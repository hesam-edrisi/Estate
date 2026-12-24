// Persian (fa) text lookup: exact dictionary, then pattern rules, then month names.
import { FA_CONTENT1 } from './fa-content1'
import { FA_CONTENT2 } from './fa-content2'
import { FA_UI1 } from './fa-ui1'
import { FA_UI2 } from './fa-ui2'

const DICT: Record<string, string> = {
  ...FA_UI1,
  ...FA_UI2,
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
  ['September', 'سپتامبر'],
  ['November', 'نوامبر'],
  ['December', 'دسامبر'],
  ['February', 'فوریه'],
  ['January', 'ژانویه'],
  ['October', 'اکتبر'],
  ['January', 'ژانویه'],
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

const lookup = (s: string) => DICT[s.toLowerCase()]

const RULES: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^(\d+) beds?$/i, (m) => `${m[1]} خوابه`],
  [/^(\d+) baths?$/i, (m) => `${m[1]} حمام`],
  [/^(\d+) receptions?$/i, (m) => `${m[1]} پذیرایی`],
  [/^([\d,]+) sq ft$/i, (m) => `${m[1]} فوت مربع`],
  [/^(\d+) years$/i, (m) => `${m[1]} سال`],
  [/^(\d+) days$/i, (m) => `${m[1]} روز`],
  [/^Saved homes \((\d+)\)$/, (m) => `خانه‌های ذخیره‌شده (${m[1]})`],
  [/^Save (.+)$/, (m) => `ذخیره ${m[1]}`],
  [/^Remove (.+) from saved homes$/, (m) => `حذف ${m[1]} از خانه‌های ذخیره‌شده`],
  [/^Remove (.+) from compare$/, (m) => `حذف ${m[1]} از مقایسه`],
  [/^Add (.+) to compare$/, (m) => `افزودن ${m[1]} به مقایسه`],
  [/^You can compare up to (\d+) homes$/, (m) => `حداکثر می‌توانید ${m[1]} خانه را مقایسه کنید`],
  [/^Or call (.+)$/, (m) => `یا تماس با ${m[1]}`],
  [/^View all (\d+) photos$/, (m) => `مشاهده همه ${m[1]} عکس`],
  [/^Open photo (\d+): (.+)$/, (m) => `باز کردن عکس ${m[1]}: ${m[2]}`],
  [/^Photo (\d+): (.+)$/, (m) => `عکس ${m[1]}: ${m[2]}`],
  [/^(.+) photos$/, (m) => `عکس‌های ${m[1]}`],
  [/^Show testimonial (\d+)$/, (m) => `نمایش نظر ${m[1]}`],
  [/^(\d+) of (\d+)$/, (m) => `${m[1]} از ${m[2]}`],
  [/^Added (\d+) to compare$/, (m) => `${m[1]} مورد به مقایسه اضافه شد`],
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
  [/^(.+), home$/, (m) => `خانه ${m[1]}`],
  [/^(.+), sold$/, (m) => `${m[1]}، فروخته‌شده`],
  [/^(.+) — Hesam Edrisi$/, (m) => `${faText(m[1])} — حسام ادریسی`],
]

/** Translate one English string to Persian. Returns the input if nothing matches. */
export function faText(input: string): string {
  if (!input) return input
  if (EXACT[input]) return EXACT[input]
  const hit = lookup(input)
  if (hit) return hit
  for (const [re, fn] of RULES) {
    const m = input.match(re)
    if (m) return fn(m)
  }
  let out = input
  for (const [en, fa] of MONTHS) {
    if (out.includes(en)) out = out.replace(new RegExp(`\\b${en}\\b`, 'g'), fa)
  }
  if (out.includes('sq ft')) out = out.replace(/([\d,]+) sq ft/g, '$1 فوت مربع')
  out = out
    .replace(/([\d.,]+) billion toman/g, '$1 میلیارد تومان')
    .replace(/([\d.,]+) million toman/g, '$1 میلیون تومان')
    .replace(/([\d.,]+) bn toman/g, '$1 میلیارد تومان')
  return out
}
