"use client"

import { useEffect, useRef, useState } from "react"
import type { Project } from "@/lib/track-config"

interface TrackAnimationProps {
  trackSvg: string
  projects: Project[]
  hoveredProject: string | null
  onDotHover: (projectId: string | null) => void
}

export function TrackAnimation({ trackSvg, projects, hoveredProject, onDotHover }: TrackAnimationProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [pathLength, setPathLength] = useState(0)
  const [dotPositions, setDotPositions] = useState<{ x: number; y: number; id: string; color: string }[]>([])
  const animationFrameRef = useRef<number>()
  const startTimeRef = useRef<number>(Date.now())

  useEffect(() => {
    const loadSvg = async () => {
      try {
        const response = await fetch(trackSvg)
        const svgText = await response.text()
        const parser = new DOMParser()
        const svgDoc = parser.parseFromString(svgText, "image/svg+xml")
        const paths = svgDoc.querySelectorAll("path")

        if (svgRef.current && paths.length > 0) {
          svgRef.current.innerHTML = ""

          let mainPath: SVGPathElement | null = null
          let maxLength = 0

          paths.forEach((path) => {
            const length = path.getTotalLength()
            if (length > maxLength) {
              maxLength = length
              mainPath = path.cloneNode(true) as SVGPathElement
            }
          })

          if (mainPath) {
            mainPath.setAttribute("fill", "none")
            mainPath.setAttribute("stroke", "url(#trackGradient)")
            mainPath.setAttribute("stroke-width", "5")
            mainPath.setAttribute("opacity", "0.8")
            mainPath.setAttribute("stroke-linecap", "round")
            mainPath.setAttribute("stroke-linejoin", "round")

            const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs")
            const gradient = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient")
            gradient.setAttribute("id", "trackGradient")
            gradient.innerHTML = `
              <stop offset="0%" style="stop-color:#C41E3A;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#FF6B35;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#C41E3A;stop-opacity:1" />
            `
            defs.appendChild(gradient)
            svgRef.current.appendChild(defs)
            svgRef.current.appendChild(mainPath)

            const viewBox = svgDoc.documentElement.getAttribute("viewBox")
            if (viewBox) {
              svgRef.current.setAttribute("viewBox", viewBox)
            }

            setPathLength(mainPath.getTotalLength())
          }
        }
      } catch (error) {
        console.error("Error loading SVG:", error)
      }
    }

    loadSvg()
  }, [trackSvg])

  useEffect(() => {
    if (pathLength === 0 || !svgRef.current) return

    const path = svgRef.current.querySelector("path")
    if (!path) return

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current
      const speed = 0.00012

      const newPositions = projects.map((project, index) => {
        const offset = (index / projects.length) * pathLength
        const distance = (elapsed * speed * pathLength + offset) % pathLength
        const point = path.getPointAtLength(distance)

        return {
          x: point.x,
          y: point.y,
          id: project.id,
          color: project.color,
        }
      })

      setDotPositions(newPositions)
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [pathLength, projects])

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg ref={svgRef} className="w-full h-full drop-shadow-2xl" style={{ maxWidth: "100%", maxHeight: "100%" }} />
      {dotPositions.map((pos) => (
        <div
          key={pos.id}
          className="absolute pointer-events-auto cursor-pointer transition-all duration-300 ease-out"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            transform: "translate(-50%, -50%)",
            zIndex: hoveredProject === pos.id ? 30 : 10,
          }}
          onMouseEnter={() => onDotHover(pos.id)}
          onMouseLeave={() => onDotHover(null)}
        >
          <div className="relative">
            {hoveredProject === pos.id && (
              <div
                className="absolute inset-0 animate-ping rounded-full"
                style={{
                  backgroundColor: pos.color,
                  opacity: 0.4,
                  width: "32px",
                  height: "32px",
                  transform: "translate(-50%, -50%)",
                  left: "50%",
                  top: "50%",
                }}
              />
            )}
            <div
              className={`relative rounded-full transition-all duration-300 ${
                hoveredProject === pos.id ? "w-7 h-7" : "w-5 h-5"
              }`}
              style={{
                backgroundColor: pos.color,
                boxShadow:
                  hoveredProject === pos.id
                    ? `0 0 30px ${pos.color}, 0 0 60px ${pos.color}80, 0 0 90px ${pos.color}40`
                    : `0 0 15px ${pos.color}, 0 0 30px ${pos.color}60`,
                border:
                  hoveredProject === pos.id ? "3px solid rgba(255,255,255,0.3)" : "2px solid rgba(255,255,255,0.2)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
