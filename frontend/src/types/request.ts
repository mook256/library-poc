export type RequestType = 'find_fulltext' | 'ithenticate' | 'book_delivery'

export const REQUEST_TYPE_LABELS: Record<RequestType, string> = {
  find_fulltext: 'บริการ Find Fulltext 4U',
  ithenticate:   'บริการตรวจการคัดลอกผลงาน (iThenticate)',
  book_delivery: 'บริการนำส่งหนังสือ (Book Delivery)',
}

export const REQUEST_TYPE_SHORT_LABELS: Record<RequestType, string> = {
  find_fulltext: 'Find Fulltext 4U',
  ithenticate:   'iThenticate',
  book_delivery: 'Book Delivery',
}

export const REQUEST_TYPE_OPTIONS: { value: RequestType; label: string }[] = [
  { value: 'find_fulltext', label: 'บริการ Find Fulltext 4U' },
  { value: 'ithenticate',   label: 'บริการตรวจการคัดลอกผลงาน (iThenticate)' },
  { value: 'book_delivery', label: 'บริการนำส่งหนังสือ (Book Delivery)' },
]

export const REQUEST_TYPE_COLORS: Record<RequestType, 'primary' | 'secondary' | 'success'> = {
  find_fulltext: 'primary',
  ithenticate:   'secondary',
  book_delivery: 'success',
}

export const REQUEST_TYPE_BADGE: Record<RequestType, { bg: string; color: string; dot: string; border: string }> = {
  find_fulltext: { bg: '#eff6ff', color: '#1d4ed8', dot: '#3b82f6', border: '#bfdbfe' },
  ithenticate:   { bg: '#faf5ff', color: '#7c3aed', dot: '#8b5cf6', border: '#ddd6fe' },
  book_delivery: { bg: '#f0fdf4', color: '#15803d', dot: '#22c55e', border: '#bbf7d0' },
}

export interface ServiceRequest {
  id: number
  requestNumber: string
  title: string
  type: RequestType
  senderName: string
  senderEmail: string
  details: string
  createdAt: string
  updatedAt: string | null
}

export interface RequestListResponse {
  items: ServiceRequest[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface CreateRequestData {
  title: string
  type: RequestType
  senderName: string
  senderEmail: string
  details: string
}

export type UpdateRequestData = CreateRequestData
