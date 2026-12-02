import { describe, expect, it, vi } from 'vitest'
import * as content from '../../src/content'
import { store, tr } from '../../src/lang'

/** Finds every translated text, however deep it is. */
function translations(value: unknown): Record<string, unknown>[] {
  if (value === null || typeof value !== 'object') return []
  if ('es' in value || 'en' in value) return [value as Record<string, unknown>]
  return Object.values(value).flatMap(translations)
}

describe('content', () => {
  it('has every text in Spanish and English', () => {
    const texts = translations({ ...content })
    expect(texts.length).toBeGreaterThan(20)
    for (const text of texts) {
      expect(text).toEqual({ es: expect.stringMatching(/\S/), en: expect.stringMatching(/\S/) })
    }
  })

  it('uses unique ids and secure links', () => {
    for (const list of [content.nav, content.projects]) {
      expect(new Set(list.map((item) => item.id)).size).toBe(list.length)
    }
    const hrefs = [...Object.values(content.links), ...content.jobs.map((job) => job.href), ...content.projects.flatMap((project) => project.href ?? [])]
    for (const href of hrefs) expect(new URL(href).protocol).toBe('https:')
  })

  it('only connects stars that exist', () => {
    for (const { edges } of content.constellations) {
      for (const star of edges.flat()) expect(content.stars).toHaveProperty([star])
    }
  })
})

describe('language and storage', () => {
  it('picks the language and leaves shared texts alone', () => {
    expect(tr({ es: 'Proyectos', en: 'Projects' }, 'en')).toBe('Projects')
    expect(tr('GitHub', 'en')).toBe('GitHub')
  })

  it('keeps working when the browser blocks storage', () => {
    const blocked = () => { throw new DOMException('Blocked', 'SecurityError') }
    vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked })
    expect(store.get('theme')).toBeNull()
    expect(() => store.set('theme', 'dark')).not.toThrow()
    vi.unstubAllGlobals()
  })
})
