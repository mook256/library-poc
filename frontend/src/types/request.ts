export type RequestType = 'find_fulltext' | 'ithenticate' | 'book_delivery'

export const REQUEST_TYPE_LABELS: Record<RequestType, string> = {
  find_fulltext: 'บริการ Find Fulltext 4U',
  ithenticate: 'บริการตรวจการคัดลอกผลงาน (iThenticate)',
  book_delivery: 'บริการนำส่งหนังสือ (Book Delivery)',
}

export const REQUEST_TYPE_OPTIONS: { value: RequestType; label: string }[] = [
  { value: 'find_fulltext', label: 'บริการ Find Fulltext 4U' },
  { value: 'ithenticate', label: 'บริการตรวจการคัดลอกผลงาน (iThenticate)' },
  { value: 'book_delivery', label: 'บริการนำส่งหนังสือ (Book Delivery)' },
]

export const REQUEST_TYPE_COLORS: Record<RequestType, string> = {
  find_fulltext: 'bg-blue-100 text-blue-800 border-blue-200',
  ithenticate: 'bg-purple-100 text-purple-800 border-purple-200',
  book_delivery: 'bg-emerald-100 text-emerald-800 border-emerald-200',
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
