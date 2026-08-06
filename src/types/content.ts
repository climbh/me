export type ContentType = 'work' | 'note'

export interface ContentFrontmatter {
  title: string
  date: string
  summary: string
  link?: string
  toc?: boolean
}

export interface ContentEntry extends ContentFrontmatter {
  type: ContentType
  slug: string
  category?: string
  body: string
  href: string
}
