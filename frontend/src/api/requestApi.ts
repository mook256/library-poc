import axios from 'axios'
import type { RequestListResponse, ServiceRequest, CreateRequestData, UpdateRequestData } from '../types/request'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

export const getRequests = (page = 1, pageSize = 10): Promise<RequestListResponse> =>
  api.get('/requests', { params: { page, pageSize } }).then(r => r.data)

export const getRequestById = (id: number): Promise<ServiceRequest> =>
  api.get(`/requests/${id}`).then(r => r.data)

export const createRequest = (data: CreateRequestData): Promise<ServiceRequest> =>
  api.post('/requests', data).then(r => r.data)

export const updateRequest = (id: number, data: UpdateRequestData): Promise<ServiceRequest> =>
  api.put(`/requests/${id}`, data).then(r => r.data)

export const deleteRequest = (id: number): Promise<void> =>
  api.delete(`/requests/${id}`).then(() => undefined)
