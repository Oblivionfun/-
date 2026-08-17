export type Camera = {
  id: string
  name: string
  aspectRatio: number
  /** 灰度夜视路在截图中呈单色 */
  monochrome?: boolean
}

export type Severity = 'alert' | 'detection'

export type ReviewSegment = {
  id: string
  camera: string
  severity: Severity
  startTime: number
  endTime: number
  thumbPath: string
  reviewed: boolean
  objects: string[]
}

export type TrackedObject = {
  id: string
  camera: string
  label: string
  startTime: number
  thumbPath: string
}

export type ExportItem = {
  id: string
  camera: string
  name: string
  start: number
  end: number
  thumbPath: string | null
}

export type SystemStats = {
  cpu: number
  gpu: number
  healthy: boolean
}
