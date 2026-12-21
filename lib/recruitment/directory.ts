// Server-side search only. Keep the larger snapshot out of the web generator.
import snapshot from './directory.json'
export { romeSource } from './sources'

export type DirectoryEntry = {
  rome: string
  title: string
  description: string
  skills: string[]
  aliases: string[]
}

export const directory: DirectoryEntry[] = snapshot
