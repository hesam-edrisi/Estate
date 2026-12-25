// Persian (fa) text lookup: exact dictionary, then pattern rules, then month names.
import { FA_CONTENT1 } from './fa-content1'
import { FA_CONTENT2 } from './fa-content2'
import { FA_UI1 } from './fa-ui1'
import { FA_UI2 } from './fa-ui2'
import { FA_UI3 } from './fa-ui3'

const DICT: Record<string, string> = {
  ...FA_UI1,
  ...FA_UI2,
  ...FA_UI3,
  ...FA_CONTENT1,
  ...FA_CONTENT2,
}

// Case-sensitive entries that would collide with the lowercase map.
const EXACT: Record<string, string> = {
  Homes: 'خانه‌ها',
  Sold: 'فروخته شد',
  'New homes, first': 'خانه‌های جدید، اول از همه',
}

const MONTHS: [string, string][] = [
  ['September', 'سپتامبر'],
  ['November', 'نوامبر'],
  ['December', 'دسامبر'],
  ['February', 'فوریه'],
  ['January', 'ژانویه'],
  ['October', 'اکتبر'],
  ['August', 'اوت'],
  ['March', 'مارس'],
  ['April', 'آوریل'],
  ['June', 'ژوئن'],
  ['July', 'ژوئیه'],
  ['Sept', 'سپتامبر'],
  ['May', 'مه'],
  ['Jan', 'ژانویه'],
  ['Feb', 'فوریه'],
  ['Mar', 'مارس'],
  ['Apr', 'آوریل'],
  ['Jun', 'ژوئن'],
  ['Jul', 'ژوئیه'],
  ['Aug', 'اوت'],
  ['Sep', 'سپتامبر'],
  ['Oct', 'اکتبر'],
  ['Nov', 'نوامبر'],
  ['Dec', 'دسامبر'],
]

const RULES: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^(\d+) beds?$/i, (m) => `${m[1]} خوابه`],
  [/^(\d+) baths?$/i, (m) => `${m[1]} حمام`],
  [/^(\d+) receptions?$/i, (m) => `${m[1]} پذیرایی`],
  [/^([\d,]+) m²$/i, (m) => `${m[1]} متر مربع`],
  [/^(\d+) years$/i, (m) => `${m[1]} سال`],
  [/^(\d+) days$/i, (m) => `${m[1]} روز`],
  [/^Saved homes \((\d+)\)$/, (m) => `خانه‌های ذخیره‌شده (${m[1]})`],
  [/^Save (.+)$/, (m) => `ذخیره ${faText(m[1])}`],
  [/^Remove (.+) from saved homes$/, (m) => `حذف ${faText(m[1])} از خانه‌های ذخیره‌شده`],
  [/^Remove (.+) from compare$/, (m) => `حذف ${faText(m[1])} از مقایسه`],
  [/^Add (.+) to compare$/, (m) => `افزودن ${faText(m[1])} به مقایسه`],
  [/^You can compare up to (\d+) homes$/, (m) => `حداکثر می‌توانید ${m[1]} خانه را مقایسه کنید`],
  [/^Or call (.+)$/, (m) => `یا تماس با ${faText(m[1])}`],
  [/^View all (\d+) photos$/, (m) => `مشاهده همه ${m[1]} عکس`],
  [/^Open photo (\d+) of (\d+)$/, (m) => `باز کردن عکس ${m[1]} از ${m[2]}`],
  [/^Open photo (\d+): (.+)$/, (m) => `باز کردن عکس ${m[1]}: ${faText(m[2])}`],
  [/^Photo (\d+): (.+)$/, (m) => `عکس ${m[1]}: ${faText(m[2])}`],
  [/^(.+) photos$/, (m) => `عکس‌های ${faText(m[1])}`],
  [/^Preview of (.+)$/, (m) => `پیش‌نمایش ${faText(m[1])}`],
  [/^Back to step (\d+): (.+)$/, (m) => `بازگشت به گام ${m[1]}: ${faText(m[2])}`],
  [/^Edit (.+)$/, (m) => `ویرایش ${faText(m[1])}`],
  [/^Show testimonial (\d+)$/, (m) => `نمایش نظر ${m[1]}`],
  [/^(\d+) of (\d+)$/, (m) => `${m[1]} از ${m[2]}`],
  [/^Added (\d+) to compare$/, (m) => `${m[1]} مورد به مقایسه اضافه شد`],
  [/^Thank you\. Your reference is (.+)\.$/, (m) => `متشکریم. کد پیگیری شما ${m[1]} است.`],
  [/^Tap the heart on any home to keep it here\.$/, () => 'برای نگه داشتن خانه، روی قلب آن بزنید.'],
  [
    /^Put up to (\d+) homes next to each other\. The best figure in each row is marked\. Your list is kept on this device\.$/,
    (m) =>
      `حداکثر ${m[1]} خانه را کنار هم بگذارید. بهترین عدد هر ردیف مشخص می‌شود. لیست شما در این دستگاه ذخیره می‌شود.`,
  ],
  [
    /^Choose “Compare” on up to (\d+) homes and they will line up here\.$/,
    (m) => `روی «مقایسه» برای حداکثر ${m[1]} خانه بزنید تا این‌جا کنار هم قرار بگیرند.`,
  ],
  [
    /^No completed sales in (.+) this year\. Homes there are on the market now\.$/,
    (m) => `امسال هیچ فروش تکمیل‌شده‌ای در ${faText(m[1])} ثبت نشده است. خانه‌های آن‌جا الان در بازار هستند.`,
  ],
  [/^([\d.,]+ (?:bn|billion|million) toman) — (.+), ([\d.,]+ (?:bn|billion|million) toman)$/, (m) => `${faText(m[1])} — ${faText(m[2])}، ${faText(m[3])}`],
  [/^(.+), home$/, (m) => `خانه ${faText(m[1])}`],
  [/^(.+), sold$/, (m) => `${faText(m[1])}، فروخته‌شده`],
  [/^(.+) — Hesam Edrisi$/, (m) => `${faText(m[1])} — حسام ادریسی`],
]

/**
 * Strings that are built by joining parts ("12.8 bn toman — No. 14, Golshan Street",
 * "Ground floor · approx. 42 m²") are translated piece by piece.
 */
const SEGMENT_SEP = /(\s+—\s+|,\s+|:\s+|\s+·\s+)/

function core(input: string): string | null {
  if (EXACT[input]) return EXACT[input]
  const hit = DICT[input.toLowerCase()]
  if (hit) return hit
  for (const [re, fn] of RULES) {
    const m = input.match(re)
    if (m) return fn(m)
  }
  return null
}

/** Translate one English string to Persian. Returns the input if nothing matches. */
export function faText(input: string, depth = 0): string {
  if (!input) return input
  let out = core(input)
  if (out === null) {
    out = input
    if (depth < 3) {
      const parts = input.split(SEGMENT_SEP)
      if (parts.length > 1) {
        let changed = false
        const joined = parts
          .map((part) => {
            if (part === '' || SEGMENT_SEP.test(part)) return part
            const t = faText(part, depth + 1)
            if (t !== part) changed = true
            return t
          })
          .join('')
        if (changed) out = joined
      }
    }
  }
  for (const [en, fa] of MONTHS) {
    if (out.includes(en)) out = out.replace(new RegExp(`\\b${en}\\b`, 'g'), fa)
  }
  if (out.includes('approx. ')) out = out.replace(/\bapprox\.\s+/g, 'حدود ')
  if (out.includes('m²')) out = out.replace(/([\d,]+) m²/g, '$1 متر مربع')
  if (out.includes(' m')) out = out.replace(/(\d+(?:\.\d+)?) × (\d+(?:\.\d+)?) m\b/g, '$1 × $2 متر')
  out = out
    .replace(/([\d.,]+) billion toman/g, '$1 میلیارد تومان')
    .replace(/([\d.,]+) million toman/g, '$1 میلیون تومان')
    .replace(/([\d.,]+) bn toman/g, '$1 میلیارد تومان')
  return out
}
