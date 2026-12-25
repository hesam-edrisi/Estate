// Applies the Persian dictionary to the live DOM (text nodes + a few attributes)
// and keeps doing so as React updates the page. Returns a cleanup that puts the
// original English back when the user switches to English.
import { faText } from './fa'

const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'] as const
// Text inside textarea is user content: keep it. Its placeholder is UI: translate it.
const SKIP_TEXT = 'script,style,noscript,textarea,[data-no-i18n]'
const SKIP_ATTR = 'script,style,noscript,[data-no-i18n]'

const texts = new Map<Text, string>()
const attrs = new Map<Element, Map<string, string>>()

/** Translate the trimmed core of a string, keeping its surrounding whitespace. */
function translatePadded(value: string): string | null {
  const m = value.match(/^(\s*)([\s\S]*?)(\s*)$/)
  if (!m || !m[2]) return null
  const out = faText(m[2])
  return out === m[2] ? null : m[1] + out + m[3]
}

function skipped(node: Node): boolean {
  const el = node.nodeType === Node.ELEMENT_NODE ? (node as Element) : node.parentElement
  return !!el?.closest(SKIP_TEXT)
}

function handleText(node: Text) {
  if (skipped(node)) return
  const cur = node.nodeValue ?? ''
  if (!cur.trim()) return
  let orig = texts.get(node)
  if (orig === undefined) orig = cur
  else if (cur !== orig && cur !== (translatePadded(orig) ?? orig)) orig = cur
  texts.set(node, orig)
  const target = translatePadded(orig) ?? orig
  if (target !== cur) node.nodeValue = target
}

function handleElement(el: Element) {
  if (el.matches?.(SKIP_ATTR)) return
  for (const name of ATTRS) {
    const cur = el.getAttribute(name)
    if (!cur) continue
    let map = attrs.get(el)
    if (!map) {
      map = new Map()
      attrs.set(el, map)
    }
    let orig = map.get(name)
    if (orig === undefined) orig = cur
    else if (cur !== orig && cur !== (faText(orig) || orig)) orig = cur
    map.set(name, orig)
    const target = faText(orig) || orig
    if (target !== cur) el.setAttribute(name, target)
  }
}

function walk(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    handleText(root as Text)
    return
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return
  if (root.nodeType === Node.ELEMENT_NODE && skipped(root)) return
  const doc = root.ownerDocument ?? (root as Document)
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT)
  let n = walker.nextNode()
  while (n) {
    if (n.nodeType === Node.TEXT_NODE) handleText(n as Text)
    else {
      handleElement(n as Element)
      if ((n as Element).matches?.(SKIP_TEXT)) {
        // Do not descend into skipped elements, but still walk their siblings.
        let next = walker.nextNode()
        while (next && root.contains(next) && (n as Element).contains(next)) next = walker.nextNode()
        n = next
        continue
      }
    }
    n = walker.nextNode()
  }
}

const META_ORIGINAL = 'originalContent'

function translateMeta() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) return
  if (!meta.dataset[META_ORIGINAL]) meta.dataset[META_ORIGINAL] = meta.content
  meta.content = faText(meta.dataset[META_ORIGINAL]!)
}

function restoreMeta() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (meta?.dataset[META_ORIGINAL]) meta.content = meta.dataset[META_ORIGINAL]
}

/** Switch the page to Persian. Returns a function that restores English. */
export function applyPersian(): () => void {
  walk(document.documentElement)
  translateMeta()

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'characterData') handleText(m.target as Text)
      else if (m.type === 'attributes') handleElement(m.target as Element)
      else m.addedNodes.forEach(walk)
    }
  })
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS],
  })

  return () => {
    observer.disconnect()
    for (const [node, orig] of texts) if (node.isConnected && node.nodeValue !== orig) node.nodeValue = orig
    for (const [el, map] of attrs) {
      if (!el.isConnected) continue
      for (const [name, orig] of map) if (el.getAttribute(name) !== orig) el.setAttribute(name, orig)
    }
    texts.clear()
    attrs.clear()
    restoreMeta()
  }
}
