export type Expense = {
  id: string
  amount: number
  category: string
  description: string
  date: Date
}

export type ExpenseFormData = Omit<Expense, 'id' | 'date'> & {
  date: string
}

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transportation',
  'Housing',
  'Utilities',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Education',
  'Other'
] as const

export type DateRange = {
  from: Date | undefined
  to: Date | undefined
}

// Travel Segments
export type Segment = 'comfort' | 'vip' | 'mice' | 'active' | 'family' | 'fishing'

export const SEGMENT_LABELS: Record<Segment, string> = {
  comfort: 'Комфорт',
  vip: 'VIP',
  mice: 'MICE',
  active: 'Активный',
  family: 'Семейный',
  fishing: 'Рыбалка'
}

export function getSegmentLabel(segment: Segment): string {
  return SEGMENT_LABELS[segment]
}