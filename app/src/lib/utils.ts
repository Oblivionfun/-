import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * 复刻截图中的相对时间写法，注意「前」之前有一个空格，
 * 这是原站 i18n 模板留下的痕迹，一并保留。
 */
export function relativeTime(epochSeconds: number, now = Date.now() / 1000) {
  const diff = Math.max(0, Math.floor(now - epochSeconds))
  if (diff < 60) return `${diff}秒 前`
  if (diff < 3600) return `${Math.floor(diff / 60)}分钟 前`
  if (diff < 86400) return `${Math.floor(diff / 3600)}小时 前`
  return `${Math.floor(diff / 86400)}天 前`
}

/** 截图样式：8月17日 下午9:07 */
export function absoluteTime(epochSeconds: number) {
  const d = new Date(epochSeconds * 1000)
  const h = d.getHours()
  const meridiem = h < 12 ? '上午' : '下午'
  const h12 = h % 12 === 0 ? 12 : h % 12
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${d.getMonth() + 1}月${d.getDate()}日 ${meridiem}${h12}:${mm}`
}

/** 时间轴刻度用，只保留时刻 */
export function clockLabel(epochSeconds: number) {
  const d = new Date(epochSeconds * 1000)
  const h = d.getHours()
  const meridiem = h < 12 ? '上午' : '下午'
  const h12 = h % 12 === 0 ? 12 : h % 12
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${meridiem}${h12}:${mm}`
}

/** 导出页标题里的绝对时间：2026-08-16 03:25:49 */
export function stampTime(epochSeconds: number) {
  const d = new Date(epochSeconds * 1000)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(
    d.getHours()
  )}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

export function thumb(seed: string, w = 480, h = 270) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`
}
