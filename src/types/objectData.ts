export type ObjectData = {
  slug: string
  name: string
  date?: string
  description: string
  images?: string[]
  carousel?: string[]
  displaytext?: string
  tags?: string[]
  thumbnails?: string[]
  pages?: [{ slug: string; title: string; content: string }]
  techstack?: [
    {
      thumbnail: string
      name: string
      url: string
    },
  ]
  libraries?: [
    {
      thumbnail: string
      name: string
      url: string
    },
  ]
  endlinks?: {
    thumbnail: string
    url: string
  }[]
  ressourcespath?: string
}
