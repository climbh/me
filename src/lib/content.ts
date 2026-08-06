import parseFrontmatter from 'front-matter'
import type { ContentEntry, ContentFrontmatter, ContentType } from '../types/content'

const workSources = import.meta.glob('../content/works/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const noteSources = import.meta.glob('../content/notes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function assertFrontmatter(attributes: Partial<ContentFrontmatter>, path: string): ContentFrontmatter {
  const { title, summary, link, toc } = attributes
  const rawDate = attributes.date as unknown
  const date = rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : rawDate
  if (typeof title !== 'string' || typeof date !== 'string' || typeof summary !== 'string' || !title || !date || !summary) {
    throw new Error(`Markdown 缺少 title、date 或 summary：${path}`)
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Markdown 日期必须使用 YYYY-MM-DD：${path}`)
  }
  if (link !== undefined && (typeof link !== 'string' || !link.trim())) {
    throw new Error(`Markdown link 必须是非空字符串：${path}`)
  }
  if (toc !== undefined && typeof toc !== 'boolean') {
    throw new Error(`Markdown toc 必须是 true 或 false：${path}`)
  }
  return { title, date, summary, ...(link ? { link } : {}), ...(toc !== undefined ? { toc } : {}) }
}

function entryFromSource(path: string, source: string, type: ContentType): ContentEntry {
  const parsed = parseFrontmatter<ContentFrontmatter>(source)
  const meta = assertFrontmatter(parsed.attributes, path)
  const segments = path.split('/')
  const filename = segments[segments.length - 1] ?? ''
  const slug = filename.replace(/\.md$/, '')
  const category = type === 'work' ? segments[segments.length - 2] : undefined

  return {
    ...meta,
    type,
    slug,
    category,
    body: parsed.body,
    href: `/${type === 'work' ? 'works' : 'notes'}/${slug}`,
  }
}

function byNewest(a: ContentEntry, b: ContentEntry) {
  return b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh-CN')
}

export const works = Object.entries(workSources)
  .map(([path, source]) => entryFromSource(path, source, 'work'))
  .sort(byNewest)

export const notes = Object.entries(noteSources)
  .map(([path, source]) => entryFromSource(path, source, 'note'))
  .sort(byNewest)

export const allEntries = [...works, ...notes].sort(byNewest)

export function groupWorksByCategory() {
  return groupBy(works, (work) => work.category ?? '未分类')
}

export function groupNotesByYear() {
  return groupBy(notes, (note) => note.date.slice(0, 4))
}

function groupBy<T>(items: T[], getKey: (item: T) => string) {
  const groups = new Map<string, T[]>()
  items.forEach((item) => {
    const key = getKey(item)
    const group = groups.get(key) ?? []
    group.push(item)
    groups.set(key, group)
  })
  return groups
}

export function findEntry(type: ContentType, slug: string) {
  const collection = type === 'work' ? works : notes
  return collection.find((entry) => entry.slug === slug)
}

export function adjacentEntries(entry: ContentEntry) {
  const collection = entry.type === 'work' ? works : notes
  const index = collection.findIndex((item) => item.slug === entry.slug)
  return {
    newer: index > 0 ? collection[index - 1] : undefined,
    older: index >= 0 && index < collection.length - 1 ? collection[index + 1] : undefined,
  }
}

export function formatDate(date: string, withYear = true) {
  const [year, month, day] = date.split('-')
  return withYear ? `${year}.${month}.${day}` : `${month}.${day}`
}
