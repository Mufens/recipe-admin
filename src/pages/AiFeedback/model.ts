export interface FeedbackReason {
  code: string
  label: string
}

export interface LowSatisfactionItem {
  id: number
  question: string
  /** 问题类型码 */
  questionType: string
  vote: 'up' | 'down'
  /** 不满意原因码 */
  reason: string
  answer: string
  note: string
  feedbackAt: string | null
}

export interface LowSatisfactionResult {
  items: LowSatisfactionItem[]
  total: number
  page: number
  pageSize: number
  pages: number
}
