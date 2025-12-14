"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import type { Project } from "@/lib/track-config"
import { X } from "lucide-react"

interface GifPreviewProps {
  project: Project | null
}

export function GifPreview({ project }: GifPreviewProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (project) {
      setIsVisible(true)
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300)
      return () => clearTimeout(timer)
    }
  }, [project])

  if (!project && !isVisible) return null

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-50 flex items-center justify-center p-4 transition-all duration-500 ${
        project ? "opacity-100 backdrop-blur-md" : "opacity-0"
      }`}
    >
      <div
        className={`absolute inset-0 bg-background/80 transition-opacity duration-500 ${
          project ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`relative transition-all duration-500 ${
          project ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
        }`}
      >
        {/* Animated glow border */}
        <div
          className="absolute -inset-1 bg-gradient-to-r from-primary via-chart-2 to-chart-3 rounded-2xl opacity-75 blur-xl animate-pulse"
          style={{
            animationDuration: "3s",
          }}
        />

        {/* Preview card */}
        <div className="relative bg-card/90 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl border border-border/50">
          {/* Header */}
          <div className="relative flex items-center justify-between p-4 border-b border-border/50 bg-muted/30">
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full animate-pulse"
                style={{
                  backgroundColor: project?.color || "#fff",
                  boxShadow: `0 0 15px ${project?.color || "#fff"}`,
                }}
              />
              <h3 className="font-semibold text-foreground">{project?.name}</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">PREVIEW</span>
              <X className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          {/* Image container */}
          <div className="relative w-[700px] h-[450px] bg-muted/20">
            {project && (
              <Image
                src={project.gif || "/placeholder.svg"}
                alt={project.name}
                fill
                className="object-cover"
                unoptimized
              />
            )}
            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Footer with color indicator */}
          <div
            className="h-2 w-full transition-all duration-500"
            style={{
              background: project
                ? `linear-gradient(90deg, ${project.color}00, ${project.color}, ${project.color}00)`
                : "transparent",
            }}
          />
        </div>
      </div>
    </div>
  )
}
