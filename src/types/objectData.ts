export type ObjectData = {
  slug: string
  name: string
  category?: string
  description: string
  images?: string[]
  carousel?: string[]
  displaytext?: string
  tags?: string[]
  endlinks?: {
    thumbnail: string
    url: string
  }[]
  ressourcespath?: string
}
