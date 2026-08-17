import type {
  Camera,
  ExportItem,
  ReviewSegment,
  SystemStats,
  TrackedObject,
} from '../types'
import { stampTime, thumb } from '../lib/utils'

/** 固定种子，保证每次刷新数据一致，便于和真站截图并排比对 */
function makeRng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0x100000000
  }
}

const rng = makeRng(20260817)
const pick = <T,>(arr: T[]) => arr[Math.floor(rng() * arr.length)]

/** 截图 01 观测到两路：一路室内灰度夜视，一路室外彩色广场 */
export const cameras: Camera[] = [
  { id: 'beach', name: 'beach', aspectRatio: 16 / 9, monochrome: true },
  { id: 'orlando', name: 'orlando', aspectRatio: 16 / 9 },
]

/** 截图 02 观测到的目标分组与数量，顺序按数量降序 */
export const objectLabels = [
  { label: '汽车', total: 10194 },
  { label: '人', total: 1935 },
  { label: '狗', total: 9 },
]

const NOW = Math.floor(Date.now() / 1000)

function buildSegments(count: number, severity: ReviewSegment['severity']) {
  return Array.from({ length: count }, (_, i) => {
    const start = NOW - i * 137 - Math.floor(rng() * 90)
    const camera = pick(cameras).id
    return {
      id: `${severity}-${i}`,
      camera,
      severity,
      startTime: start,
      endTime: start + 20 + Math.floor(rng() * 100),
      thumbPath: thumb(`${severity}-${camera}-${i}`),
      reviewed: rng() > 0.75,
      objects: [pick(objectLabels).label],
    } satisfies ReviewSegment
  })
}

export const reviewSegments: ReviewSegment[] = [
  ...buildSegments(306, 'alert'),
  ...buildSegments(116, 'detection'),
].sort((a, b) => b.startTime - a.startTime)

export const trackedObjects: TrackedObject[] = objectLabels.flatMap(
  ({ label }) =>
    Array.from({ length: 10 }, (_, i) => {
      const camera = pick(cameras).id
      return {
        id: `${label}-${i}`,
        camera,
        label,
        startTime: NOW - (label === '狗' ? 36000 : 60) * (i + 1),
        thumbPath: thumb(`obj-${label}-${i}`, 300, 400),
      } satisfies TrackedObject
    })
)

/** 截图 04：既有自定义短名，也有自动生成的时间区间名；末位一张缩略图加载失败 */
export const exportItems: ExportItem[] = Array.from({ length: 11 }, (_, i) => {
  const start = NOW - (i + 1) * 86400 - 3600
  const end = start + 4 * 3600
  const custom = ['Test', 'Test', null, null, '门', null, null, null, '123', null, '123']
  const isBroken = i === 10
  return {
    id: `export-${i}`,
    camera: 'orlando',
    name: custom[i] ?? `Orlando ${stampTime(start)} ${stampTime(end)}`,
    start,
    end,
    thumbPath: isBroken ? null : thumb(`export-${i}`, 640, 360),
  } satisfies ExportItem
})

export function systemStats(): SystemStats {
  return {
    cpu: 14 + Math.floor(Math.random() * 42),
    gpu: Math.random() > 0.7 ? Math.floor(Math.random() * 6) : 0,
    healthy: true,
  }
}
