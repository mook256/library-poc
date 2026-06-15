import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getRequestById, updateRequest, deleteRequest } from '../api/requestApi'
import { REQUEST_TYPE_OPTIONS } from '../types/request'
import type { UpdateRequestData, RequestType } from '../types/request'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { toast } from '../components/Toast'
import { LoadingSpinner } from '../components/LoadingSpinner'

type FormErrors = Partial<Record<keyof UpdateRequestData, string>>

function validateForm(data: UpdateRequestData): FormErrors {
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

export function RequestEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [form, setForm] = useState<UpdateRequestData>({ title: '', type: '' as RequestType, senderName: '', senderEmail: '', details: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    if (!id) return
    getRequestById(Number(id))
      .then(data => {
        setForm({ title: data.title, type: data.type, senderName: data.senderName, senderEmail: data.senderEmail, details: data.details })
      })
      .catch(() => { toast.error('ไม่พบรายการที่ต้องการ'); navigate('/') })
      .finally(() => setLoading(false))
  }, [id, navigate])

  const handleChange = (field: keyof UpdateRequestData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateForm(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSaving(true)
    try {
      await updateRequest(Number(id), form)
      toast.success('แก้ไข Request สำเร็จ!')
      navigate('/')
    } catch {
      toast.error('เกิดข้อผิดพลาด กรุณาลองใหม่')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteRequest(Number(id))
      toast.success('ลบ Request สำเร็จ!')
      navigate('/')
    } catch {
      toast.error('เกิดข้อผิดพลาด ไม่สามารถลบได้')
      setShowConfirm(false)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <LoadingSpinner text="กำลังโหลดข้อมูล..." />
    </div>
  )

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
            <h1 className="text-xl font-bold text-white">แก้ไข Request</h1>
            <p className="text-primary-200 text-sm">แก้ไขข้อมูลและบันทึก</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} noValidate>
          <div className="card space-y-6">
            <div>
              <label className="form-label">หัวข้อ Request <span className="text-red-500">*</span></label>
              <input type="text" className={errors.title ? 'form-input-error' : 'form-input'} value={form.title} onChange={e => handleChange('title', e.target.value)} placeholder="กรอกหัวข้อ Request" />
              {errors.title && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.title}</p>}
            </div>

            <div>
              <label className="form-label">ประเภท Request <span className="text-red-500">*</span></label>
              <select className={errors.type ? 'form-input-error' : 'form-input'} value={form.type} onChange={e => handleChange('type', e.target.value)}>
                <option value="">-- เลือกประเภท --</option>
                {REQUEST_TYPE_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
              {errors.type && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.type}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="form-label">ชื่อผู้ส่ง <span className="text-red-500">*</span></label>
                <input type="text" className={errors.senderName ? 'form-input-error' : 'form-input'} value={form.senderName} onChange={e => handleChange('senderName', e.target.value)} placeholder="ชื่อ-นามสกุล" />
                {errors.senderName && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.senderName}</p>}
              </div>
              <div>
                <label className="form-label">อีเมลผู้ส่ง <span className="text-red-500">*</span></label>
                <input type="email" className={errors.senderEmail ? 'form-input-error' : 'form-input'} value={form.senderEmail} onChange={e => handleChange('senderEmail', e.target.value)} placeholder="email@example.com" />
                {errors.senderEmail && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.senderEmail}</p>}
              </div>
            </div>

            <div>
              <label className="form-label">รายละเอียด <span className="text-red-500">*</span></label>
              <textarea rows={5} className={errors.details ? 'form-input-error resize-none' : 'form-input resize-none'} value={form.details} onChange={e => handleChange('details', e.target.value)} placeholder="อธิบายรายละเอียดของคำขอบริการ..." />
              {errors.details && <p className="form-error"><svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>{errors.details}</p>}
            </div>

            <div className="flex gap-3 items-center justify-between pt-2 border-t border-gray-100">
              <button
                type="button"
                className="btn-danger px-5 py-2.5 text-sm gap-2"
                onClick={() => setShowConfirm(true)}
                disabled={saving || deleting}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                ลบรายการนี้
              </button>
              <div className="flex gap-3">
                <button type="button" className="btn-secondary px-6 py-2.5 text-sm" onClick={() => navigate('/')} disabled={saving || deleting}>ยกเลิก</button>
                <button type="submit" className="btn-primary px-6 py-2.5 text-sm" disabled={saving || deleting}>
                  {saving ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                      กำลังบันทึก...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      บันทึกการเปลี่ยนแปลง
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </main>

      <ConfirmDialog
        open={showConfirm}
        title="ยืนยันการลบ"
        message="ต้องการลบรายการนี้ใช่หรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้"
        confirmLabel="ลบรายการ"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
        loading={deleting}
      />
    </div>
  )
}
