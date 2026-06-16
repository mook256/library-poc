import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import CircularProgress from '@mui/material/CircularProgress'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import { getRequestById, updateRequest, deleteRequest } from '../api/requestApi'
import { REQUEST_TYPE_OPTIONS } from '../types/request'
import type { UpdateRequestData, RequestType } from '../types/request'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { toast } from '../components/Toast'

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
    <Box sx={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <LoadingSpinner text="กำลังโหลดข้อมูล..." />
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>

      {/* ── Page header ─────────────────────────────── */}
      <Box sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        px: { xs: 3, md: 4 },
        py: 2,
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        boxShadow: '0 1px 4px rgba(15,30,53,0.05)',
      }}>
        <IconButton
          onClick={() => navigate('/')}
          size="small"
          sx={{
            color: 'text.secondary', bgcolor: '#f0f4fa',
            '&:hover': { bgcolor: '#e2eaf3', color: 'text.primary' },
            transition: 'all 0.15s ease',
          }}
        >
          <ArrowBackRoundedIcon sx={{ fontSize: 18 }} />
        </IconButton>
        <Box sx={{
          width: 36, height: 36, bgcolor: '#faf5ff', borderRadius: 2,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <EditRoundedIcon sx={{ color: '#7c3aed', fontSize: 19 }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.2 }}>
            แก้ไข Request
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.78rem', mt: 0.1 }}>
            แก้ไขข้อมูลและกดบันทึก
          </Typography>
        </Box>
      </Box>

      {/* ── Content ─────────────────────────────────── */}
      <Box sx={{ p: { xs: 2.5, md: 4 }, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ width: '100%', maxWidth: 720 }}>
          <Paper sx={{ overflow: 'hidden' }}>
            <Box sx={{ height: 4, background: 'linear-gradient(90deg, #7c3aed 0%, #1a6fd4 50%, #22c55e 100%)' }} />

            <Box sx={{ px: 4, pt: 3, pb: 2.5, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 38, height: 38, bgcolor: '#faf5ff', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <EditRoundedIcon sx={{ color: '#7c3aed', fontSize: 20 }} />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: 1.3 }}>แก้ไขข้อมูลคำขอบริการ</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>อัปเดตข้อมูลด้านล่าง แล้วกด "บันทึก"</Typography>
              </Box>
            </Box>

            <Box component="form" onSubmit={handleSubmit} noValidate sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="หัวข้อ Request" required fullWidth
                placeholder="กรอกหัวข้อของคำขอบริการ"
                value={form.title} onChange={e => handleChange('title', e.target.value)}
                error={!!errors.title} helperText={errors.title}
              />

              <TextField
                select label="ประเภทบริการ" required fullWidth
                value={form.type} onChange={e => handleChange('type', e.target.value)}
                error={!!errors.type} helperText={errors.type}
              >
                <MenuItem value="">-- เลือกประเภทบริการ --</MenuItem>
                {REQUEST_TYPE_OPTIONS.map(opt => (
                  <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                ))}
              </TextField>

              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                <TextField
                  label="ชื่อผู้ส่ง" required fullWidth placeholder="ชื่อ-นามสกุล"
                  value={form.senderName} onChange={e => handleChange('senderName', e.target.value)}
                  error={!!errors.senderName} helperText={errors.senderName}
                />
                <TextField
                  label="อีเมลผู้ส่ง" type="email" required fullWidth placeholder="example@domain.com"
                  value={form.senderEmail} onChange={e => handleChange('senderEmail', e.target.value)}
                  error={!!errors.senderEmail} helperText={errors.senderEmail}
                />
              </Box>

              <TextField
                label="รายละเอียด" required fullWidth multiline rows={5}
                placeholder="อธิบายรายละเอียดของคำขอบริการ..."
                value={form.details} onChange={e => handleChange('details', e.target.value)}
                error={!!errors.details} helperText={errors.details}
              />

              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Button
                  type="button" variant="outlined" color="error"
                  startIcon={<DeleteRoundedIcon />}
                  onClick={() => setShowConfirm(true)}
                  disabled={saving || deleting}
                  sx={{ px: 2.5 }}
                >
                  ลบรายการ
                </Button>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button variant="outlined" color="inherit" onClick={() => navigate('/')} disabled={saving || deleting} sx={{ px: 3 }}>
                    ยกเลิก
                  </Button>
                  <Button
                    type="submit" variant="contained" disabled={saving || deleting}
                    sx={{ px: 3 }}
                    startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <CheckRoundedIcon />}
                  >
                    {saving ? 'กำลังบันทึก...' : 'บันทึก'}
                  </Button>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Box>

      <ConfirmDialog
        open={showConfirm}
        title="ยืนยันการลบ"
        message="ต้องการลบรายการนี้ใช่หรือไม่? การดำเนินการนี้ไม่สามารถย้อนกลับได้"
        confirmLabel="ลบรายการ"
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
        loading={deleting}
      />
    </Box>
  )
}
