/// <reference types="vite/client" />

import type { ArtMode } from './types/art'

declare module 'vue-router' {
  interface RouteMeta {
    art?: ArtMode
  }
}

declare module '*.md' {
  const source: string
  export default source
}
