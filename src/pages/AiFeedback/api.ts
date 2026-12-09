import request from '@/utils/request'
import type { FeedbackReason, LowSatisfactionResult } from './model'

export interface LowSatisfactionParams {
  keyword: string
  reason: string
  page: number
  pageSize: number
}

export function fetchFeedbackReasons(signal?: AbortSignal) {
  return request.get<FeedbackReason[]>('/api/ai/feedback-reasons', { signal })
}

/** 低满意问题榜 */
export function fetchLowSatisfaction(
  params: LowSatisfactionParams,
  signal?: AbortSignal,
) {
  return request.post<LowSatisfactionResult>('/api/ai/feedback/rank', params, {
    signal,
  })
}
