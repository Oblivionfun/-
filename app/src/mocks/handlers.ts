import { http, HttpResponse } from 'msw'
import {
  cameras,
  exportItems,
  objectLabels,
  reviewSegments,
  systemStats,
  trackedObjects,
} from './db'

/**
 * 接口形状由我们自己定义，不是从真站抓包得来的。
 * 目标是「前端 + mock」可独立运行；真站接口到手后只需替换这一层。
 */
export const handlers = [
  http.get('/api/config', () =>
    HttpResponse.json({ cameras, labels: objectLabels })
  ),

  http.get('/api/review', ({ request }) => {
    const url = new URL(request.url)
    const severity = url.searchParams.get('severity') ?? 'alert'
    const camera = url.searchParams.get('camera')
    const includeReviewed = url.searchParams.get('reviewed') === '1'

    const rows = reviewSegments.filter(
      (s) =>
        s.severity === severity &&
        (!camera || s.camera === camera) &&
        (includeReviewed || !s.reviewed)
    )
    return HttpResponse.json(rows)
  }),

  http.get('/api/review/counts', () =>
    HttpResponse.json({
      alert: reviewSegments.filter((s) => s.severity === 'alert' && !s.reviewed)
        .length,
      detection: reviewSegments.filter(
        (s) => s.severity === 'detection' && !s.reviewed
      ).length,
    })
  ),

  http.get('/api/events', () => HttpResponse.json(trackedObjects)),

  http.get('/api/exports', () => HttpResponse.json(exportItems)),

  http.get('/api/stats', () => HttpResponse.json(systemStats())),

  /** 匿名身份访问系统页，复刻截图 03 的无权限态 */
  http.get('/api/system', () =>
    HttpResponse.json({ message: '您没有权限查看此页面。' }, { status: 403 })
  ),
]
