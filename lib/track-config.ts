export interface Project {
  id: string
  name: string
  gif: string
  url: string
  color: string
}

export interface Track {
  id: string
  name: string
  svg: string
}

export const projects: Project[] = [
  {
    id: "oscar-mayer",
    name: "Oscar Mayer",
    gif: "/projects/oscar-mayer.gif",
    url: "/projects/oscar-mayer",
    color: "#FFCC00",
  },
  {
    id: "racing-kart",
    name: "Racing Team",
    gif: "/projects/racing-kart.gif",
    url: "/projects/racing-kart",
    color: "#FF6B35",
  },
  {
    id: "pods",
    name: "PODS",
    gif: "/projects/pods.gif",
    url: "/projects/pods",
    color: "#C41E3A",
  },
  {
    id: "zzzquil",
    name: "ZzzQuil",
    gif: "/projects/zzzquil.gif",
    url: "/projects/zzzquil",
    color: "#663399",
  },
  {
    id: "racing-sunset",
    name: "Motorsport",
    gif: "/projects/racing-sunset.gif",
    url: "/projects/racing-sunset",
    color: "#E91E63",
  },
  {
    id: "placeholder",
    name: "Coming Soon",
    gif: "/racing-project.jpg",
    url: "/projects/placeholder",
    color: "#00BCD4",
  },
]

export const tracks: Track[] = [
  {
    id: "cota",
    name: "Circuit of the Americas",
    svg: "/tracks/cota.svg",
  },
  {
    id: "alternative",
    name: "Alternative Circuit",
    svg: "/tracks/alternative.svg",
  },
]
