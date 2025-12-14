"use client"

import { Button } from "@/components/ui/button"
import type { Track } from "@/lib/track-config"
import { MapPin } from "lucide-react"

interface TrackToggleProps {
  tracks: Track[]
  currentTrack: string
  onTrackChange: (trackId: string) => void
}

export function TrackToggle({ tracks, currentTrack, onTrackChange }: TrackToggleProps) {
  return (
    <div className="relative inline-flex items-center">
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-chart-2/20 to-chart-3/20 rounded-xl blur" />

      <div className="relative flex items-center gap-3 p-1.5 bg-card/80 backdrop-blur-xl rounded-xl border border-border/50">
        <div className="flex items-center gap-2 px-3">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Track</span>
        </div>

        <div className="h-6 w-px bg-border" />

        <div className="flex gap-1">
          {tracks.map((track) => {
            const isActive = currentTrack === track.id
            return (
              <Button
                key={track.id}
                onClick={() => onTrackChange(track.id)}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className={`relative text-xs font-mono transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "hover:bg-muted/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <div
                    className="absolute inset-0 bg-primary/20 rounded blur-sm animate-pulse"
                    style={{ animationDuration: "2s" }}
                  />
                )}
                <span className="relative z-10">{track.name}</span>
              </Button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
