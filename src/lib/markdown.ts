import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import markdown from 'highlight.js/lib/languages/markdown'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import { marked } from 'marked'
import { markedHighlight } from 'marked-highlight'

export interface MarkdownHeading {
  id: string
  level: number
  text: string
}

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('css', css)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('markdown', markdown)
hljs.registerLanguage('md', markdown)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('ts', typescript)
hljs.registerLanguage('html', xml)
hljs.registerLanguage('xml', xml)

marked.use(
  markedHighlight({
    langPrefix: 'hljs language-',
    highlight(code, language) {
      if (language && hljs.getLanguage(language)) {
        return hljs.highlight(code, { language }).value
      }
      return hljs.highlightAuto(code).value
    },
  }),
)

marked.setOptions({
  gfm: true,
  breaks: false,
})

export function renderMarkdown(source: string) {
  const renderer = new marked.Renderer()
  const slug = createHeadingSlugger()

  renderer.heading = function ({ tokens, depth, text }) {
    const id = slug(text)
    return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`
  }

  return marked.parse(source, { renderer }) as string
}

export function extractMarkdownHeadings(source: string): MarkdownHeading[] {
  const slug = createHeadingSlugger()

  return marked.lexer(source).flatMap((token) => {
    if (token.type !== 'heading') return []

    return [{
      id: slug(token.text),
      level: token.depth,
      text: plainHeadingText(token.text),
    }]
  })
}

function createHeadingSlugger() {
  const occurrences = new Map<string, number>()

  return (text: string) => {
    const base = plainHeadingText(text)
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-') || 'section'
    const occurrence = occurrences.get(base) ?? 0
    occurrences.set(base, occurrence + 1)
    return occurrence === 0 ? base : `${base}-${occurrence + 1}`
  }
}

function plainHeadingText(text: string) {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_~`]/g, '')
    .replace(/<[^>]+>/g, '')
    .trim()
}
