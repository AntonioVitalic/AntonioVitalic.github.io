import type { Lang, Text } from './content'

export const tr = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang])

export const store = {
  get(key: string) {
    try { return localStorage.getItem(key) } catch { return null }
  },
  set(key: string, value: string) {
    try { localStorage.setItem(key, value) } catch { /* Storage may be blocked. */ }
  },
}
