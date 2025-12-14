"use client"

import { useState } from "react"
import { TrackAnimation } from "@/components/track-animation"
import { ProjectLeaderboard } from "@/components/project-leaderboard"
import { GifPreview } from "@/components/gif-preview"
import { TrackToggle } from "@/components/track-toggle"
import { projects, tracks } from "@/lib/track-config"
import { Flag, Zap, Trophy } from "lucide-react"

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const [currentTrackId, setCurrentTrackId] = useState(tracks[0].id)

  const currentTrack = tracks.find((t) => t.id === currentTrackId) || tracks[0]
  const hoveredProjectData = projects.find((p) => p.id === hoveredProject)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 text-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent -z-10" />

      <div className="max-w-[1920px] mx-auto px-4 md:px-8 py-6 md:py-12">
        <header className="mb-8 md:mb-16">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-1 h-16 bg-gradient-to-b from-primary via-chart-2 to-chart-3 rounded-full" />
                <div>
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent">
                    Racing Portfolio
                  </h1>
                  <p className="text-muted-foreground font-mono text-sm mt-2 tracking-wider">
                    INTERACTIVE PROJECT SHOWCASE • EST. 2024
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 pl-4">
                <div className="flex items-center gap-2 text-sm">
                  <Trophy className="w-4 h-4 text-chart-2" />
                  <span className="font-mono text-muted-foreground">{projects.length} Projects</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="w-4 h-4 text-chart-3" />
                  <span className="font-mono text-muted-foreground">Live Animation</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Flag className="w-4 h-4 text-primary" />
                  <span className="font-mono text-muted-foreground">{currentTrack.name}</span>
                </div>
              </div>
            </div>

            <TrackToggle tracks={tracks} currentTrack={currentTrackId} onTrackChange={setCurrentTrackId} />
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px] gap-6 lg:gap-8">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-chart-2 to-chart-3 rounded-2xl opacity-20 group-hover:opacity-30 transition duration-500 blur" />
            <div className="relative bg-card/80 backdrop-blur-xl rounded-2xl border border-border/50 p-6 md:p-10 min-h-[500px] md:min-h-[800px]">
              <TrackAnimation
                trackSvg={currentTrack.svg}
                projects={projects}
                hoveredProject={hoveredProject}
                onDotHover={setHoveredProject}
              />
            </div>
          </div>

          <div className="relative">
            <div className="sticky top-6 space-y-6">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-chart-3 via-primary to-chart-2 rounded-2xl opacity-20 group-hover:opacity-30 transition duration-500 blur" />
                <div className="relative bg-card/80 backdrop-blur-xl rounded-2xl border border-border/50 p-6 md:p-8">
                  <ProjectLeaderboard
                    projects={projects}
                    hoveredProject={hoveredProject}
                    onProjectHover={setHoveredProject}
                  />
                </div>
              </div>

              <div className="relative bg-muted/30 backdrop-blur-xl rounded-xl border border-border/30 p-6">
                <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-3">
                  How to Navigate
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Hover over racing dots to preview projects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-chart-2 mt-1">•</span>
                    <span>Click leaderboard items to explore details</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-chart-3 mt-1">•</span>
                    <span>Switch tracks to view different layouts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <GifPreview project={hoveredProjectData || null} />
    </main>
  )
}
