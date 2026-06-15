import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createRequest } from '../api/requestApi'
import { REQUEST_TYPE_OPTIONS } from '../types/request'
import type { CreateRequestData, RequestType } from '../types/request'
import { toast } from '../components/Toast'

type FormErrors = Partial<Record<keyof CreateRequestData, string>>

function validateForm(data: CreateRequestData): FormErrors {
  const errors: FormErrors = {}
  if (!data.title.trim()) errors.title = 'กรุณากรอกหัวข้อ Request'
  if (!data.type) errors.type = 'กรุณาเลือกประเภท'
  if (!data.senderName.trim()) errors.senderName = 'กรุณากรอกชื่อผู้ส่ง'
  if (!data.senderEmail.trim()) {
    errors.senderEmail = 'กรุณากรอกอีเมล'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.senderEmail)) {
    errors.senderEmail = 'รูปแบบอีเมลไม่ถูกต้อง'
  }
  if (!data.details.trim()) errors.details = 'กรุณากรอกรายละเอียด'
  return errors
}

export function RequestCreatePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState<CreateRequestData>({ title: '', type: '' as RequestType, senderName: '', senderEmail: '', details: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const handleChange = (field: keyof CreateRequestData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateForm(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    try {
      await createRequest(form)
      toast.success('เพิ่ม Request สำเร็จ!')
      navigate('/')
    } catch {
      toast.error('เกิดข้อผิดพลาด กรุณาลองใหม่')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-800 shadow-lg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="text-primary-200 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">เพิ่ม Request ใหม่</h1>
            <p className="text-primary-200 text-sm">กรอกข้อมูลให้ครบทุกช่อง</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} noValidate>
          <div className="card space-y-6">
            <div>
              <label className="form-label">หัวข้อ Request <span className="text-red-500">*</span></label>
              <input
                type="text"
                className={errors.title ? 'form-input-error' : 'form-input'}
                placeholder="กรอกหัวข้อ Request"
                value={form.title}
                onChange={e => handleChange('title', e.target.value)}
              />
              {errors.title && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.title}</p>}
            </div>

            <div>
              <label className="form-label">ประเภท Request <span className="text-red-500">*</span></label>
              <select
                className={errors.type ? 'form-input-error' : 'form-input'}
                value={form.type}
                onChange={e => handleChange('type', e.target.value)}
              >
                <option value="">-- เลือกประเภท --</option>
                {REQUEST_TYPE_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              {errors.type && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.type}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="form-label">ชื่อผู้ส่ง <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  className={errors.senderName ? 'form-input-error' : 'form-input'}
                  placeholder="ชื่อ-นามสกุล"
                  value={form.senderName}
                  onChange={e => handleChange('senderName', e.target.value)}
                />
                {errors.senderName && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.senderName}</p>}
              </div>
              <div>
                <label className="form-label">อีเมลผู้ส่ง <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  className={errors.senderEmail ? 'form-input-error' : 'form-input'}
                  placeholder="email@example.com"
                  value={form.senderEmail}
                  onChange={e => handleChange('senderEmail', e.target.value)}
                />
                {errors.senderEmail && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.senderEmail}</p>}
              </div>
            </div>

            <div>
              <label className="form-label">รายละเอียด <span className="text-red-500">*</span></label>
              <textarea
                rows={5}
                className={errors.details ? 'form-input-error resize-none' : 'form-input resize-none'}
                placeholder="อธิบายรายละเอียดของคำขอบริการ..."
                value={form.details}
                onChange={e => handleChange('details', e.target.value)}
              />
              {errors.details && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.details}</p>}
            </div>

            <div className="flex gap-3 justify-end pt-2 border-t border-gray-100">
              <button type="button" className="btn-secondary px-6 py-2.5 text-sm" onClick={() => navigate('/')} disabled={loading}>
                ยกเลิก
              </button>
              <button type="submit" className="btn-success px-6 py-2.5 text-sm" disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    กำลังบันทึก...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    บันทึก
                  </span>
                )}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
