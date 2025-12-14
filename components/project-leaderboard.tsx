"use client"
import type { Project } from "@/lib/track-config"
import { ExternalLink } from "lucide-react"

interface ProjectLeaderboardProps {
  projects: Project[]
  hoveredProject: string | null
  onProjectHover: (projectId: string | null) => void
}

export function ProjectLeaderboard({ projects, hoveredProject, onProjectHover }: ProjectLeaderboardProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest">Project Grid</h2>
        <div className="text-xs font-mono text-muted-foreground/60">{projects.length} Items</div>
      </div>

      {projects.map((project, index) => (
        <a
          key={project.id}
          href={project.url}
          className="block group"
          onMouseEnter={() => onProjectHover(project.id)}
          onMouseLeave={() => onProjectHover(null)}
        >
          <div
            className={`relative flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
              hoveredProject === project.id ? "bg-muted/50 shadow-lg scale-[1.02]" : "bg-muted/20 hover:bg-muted/30"
            }`}
          >
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-lg font-mono text-sm font-bold transition-all duration-300 ${
                hoveredProject === project.id ? "scale-110" : ""
              }`}
              style={{
                background:
                  hoveredProject === project.id
                    ? `linear-gradient(135deg, ${project.color}, ${project.color}dd)`
                    : "var(--muted)",
                color: hoveredProject === project.id ? "#fff" : "var(--muted-foreground)",
                boxShadow: hoveredProject === project.id ? `0 4px 20px ${project.color}40` : "none",
              }}
            >
              {(index + 1).toString().padStart(2, "0")}
            </div>

            <div className="flex-1 min-w-0">
              <div className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {project.name}
              </div>
              <div className="text-xs font-mono text-muted-foreground mt-0.5">
                Project {(index + 1).toString().padStart(2, "0")}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  hoveredProject === project.id ? "animate-pulse" : ""
                }`}
                style={{
                  backgroundColor: project.color,
                  boxShadow: hoveredProject === project.id ? `0 0 15px ${project.color}` : "none",
                }}
              />
              <ExternalLink
                className={`w-4 h-4 text-muted-foreground transition-all duration-300 ${
                  hoveredProject === project.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                }`}
              />
            </div>

            <div
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-r-full transition-all duration-300 ${
                hoveredProject === project.id ? "h-full opacity-100" : "h-0 opacity-0"
              }`}
              style={{
                background: `linear-gradient(to bottom, ${project.color}, ${project.color}80)`,
                boxShadow: hoveredProject === project.id ? `0 0 20px ${project.color}` : "none",
              }}
            />
          </div>
        </a>
      ))}
    </div>
  )
}
