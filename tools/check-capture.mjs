#!/usr/bin/env node
/**
 * 素材体检：在开工前发现会导致素材作废的问题。
 *
 *   node tools/check-capture.mjs <素材目录>
 *
 * 检查项：
 *   1. 非 PNG 文件（JPEG 压缩会让细小文字无法辨认）
 *   2. 分辨率不一致（说明浏览器缩放或窗口大小变过，无法统一标定像素）
 *   3. 疑似手机拍屏（非常规宽高比）
 *   4. 命名不符合 {模块号}-{页面号}_{名称}_{状态}.png
 *   5. 模块覆盖情况，以及是否缺少弹窗/表单/空态这类关键状态
 */

import { readdirSync, statSync, openSync, readSync, closeSync } from 'node:fs'
import { join, extname, basename } from 'node:path'

const root = process.argv[2]
if (!root) {
  console.error('用法: node tools/check-capture.mjs <素材目录>')
  process.exit(1)
}

/** 直接读 PNG 文件头拿宽高，避免引入图像库依赖 */
function pngSize(file) {
  const fd = openSync(file, 'r')
  const buf = Buffer.alloc(24)
  readSync(fd, buf, 0, 24, 0)
  closeSync(fd)
  const isPng = buf.subarray(0, 8).equals(
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  )
  if (!isPng) return null
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
}

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out.push(...walk(full))
    else out.push(full)
  }
  return out
}

const NAME_RE = /^\d{2}-\d+_[^_]+(_[^_]+)?$/
const STATE_KEYWORDS = ['弹窗', '表单', '展开', '空', '详情', '新增', '编辑', '错误']
const COMMON_RATIOS = [16 / 9, 16 / 10, 4 / 3, 3 / 2, 21 / 9]

const files = walk(root)
const images = files.filter((f) => /\.(png|jpe?g|webp|bmp|gif)$/i.test(f))

const problems = { format: [], naming: [], ratio: [] }
const sizes = new Map()
const modules = new Map()

for (const file of images) {
  const name = basename(file, extname(file))

  if (extname(file).toLowerCase() !== '.png') {
    problems.format.push(file)
    continue
  }

  const size = pngSize(file)
  if (!size) {
    problems.format.push(file)
    continue
  }

  const key = `${size.width}×${size.height}`
  sizes.set(key, (sizes.get(key) ?? 0) + 1)

  const ratio = size.width / size.height
  if (!COMMON_RATIOS.some((r) => Math.abs(r - ratio) < 0.06)) {
    problems.ratio.push(`${file}  (${key}, 宽高比 ${ratio.toFixed(2)})`)
  }

  if (!NAME_RE.test(name)) problems.naming.push(file)

  const mod = name.match(/^(\d{2})-/)?.[1]
  if (mod) {
    if (!modules.has(mod)) modules.set(mod, [])
    modules.get(mod).push(name)
  }
}

const line = (s = '') => console.log(s)
line(`素材目录: ${root}`)
line(`图片总数: ${images.length}`)
line()

line('── 分辨率分布 ──')
const sorted = [...sizes.entries()].sort((a, b) => b[1] - a[1])
for (const [size, n] of sorted) line(`  ${size}  ×${n}`)
if (sorted.length > 1) {
  line()
  line(`  ⚠ 出现 ${sorted.length} 种分辨率。多半是浏览器缩放或窗口大小变过，`)
  line('    这会让像素标定失效。请确认是否需要重拍，或至少标注每组的采集条件。')
}
line()

if (problems.format.length) {
  line('── 格式不合格（非 PNG 或文件损坏）──')
  problems.format.forEach((f) => line(`  ✗ ${f}`))
  line()
}

if (problems.ratio.length) {
  line('── 宽高比异常（疑似手机拍屏或被裁剪）──')
  problems.ratio.forEach((f) => line(`  ⚠ ${f}`))
  line()
}

if (problems.naming.length) {
  line('── 命名不符合规范 ──')
  line('  期望格式: 03-2_告警中心_详情弹窗.png')
  problems.naming.slice(0, 20).forEach((f) => line(`  ⚠ ${f}`))
  if (problems.naming.length > 20) {
    line(`  …… 另有 ${problems.naming.length - 20} 个`)
  }
  line()
}

line('── 模块覆盖 ──')
if (modules.size === 0) {
  line('  未识别到任何模块编号，无法评估覆盖情况。')
} else {
  for (const [mod, names] of [...modules.entries()].sort()) {
    const hasState = names.some((n) =>
      STATE_KEYWORDS.some((k) => n.includes(k))
    )
    const flag = hasState ? '  ' : ' ⚠'
    const note = hasState ? '' : '  (只有默认态，缺少弹窗/表单/空态)'
    line(`${flag} 模块 ${mod}: ${names.length} 张${note}`)
  }
}
line()

const fatal = problems.format.length > 0 || sorted.length > 1
line(fatal ? '结论: 存在会影响还原精度的问题，建议先补拍。' : '结论: 素材可用。')
process.exit(fatal ? 1 : 0)
