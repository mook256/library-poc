import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import CircularProgress from '@mui/material/CircularProgress'
import Collapse from '@mui/material/Collapse'
import Skeleton from '@mui/material/Skeleton'
import { DataGrid } from '@mui/x-data-grid'
import type { GridColDef, GridRenderCellParams, GridPaginationModel, GridRowSelectionModel, GridRowId } from '@mui/x-data-grid'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded'
import InboxRoundedIcon from '@mui/icons-material/InboxRounded'
import WarningRoundedIcon from '@mui/icons-material/WarningRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import FindInPageRoundedIcon from '@mui/icons-material/FindInPageRounded'
import PlagiarismRoundedIcon from '@mui/icons-material/PlagiarismRounded'
import LocalShippingRoundedIcon from '@mui/icons-material/LocalShippingRounded'
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded'
import { getRequests, deleteRequest } from '../api/requestApi'
import { REQUEST_TYPE_SHORT_LABELS, REQUEST_TYPE_BADGE } from '../types/request'
import type { ServiceRequest, RequestType } from '../types/request'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { toast } from '../components/Toast'
import { sxRequestNumberBadge, sxWarningIconBox, sxDialogActions } from '../styles/sx'

function formatThaiDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })
}

function TypeBadge({ type }: { type: RequestType }) {
  const cfg = REQUEST_TYPE_BADGE[type]
  return (
    <Box component="span" sx={{
      color: cfg.color,
      fontSize: '0.82rem', fontWeight: 700, whiteSpace: 'nowrap',
    }}>
      {REQUEST_TYPE_SHORT_LABELS[type]}
    </Box>
  )
}

interface StatCardProps {
  label: string
  sublabel: string
  count: number | null
  loading: boolean
  icon: React.ReactNode
  accent: string
  bg: string
  border: string
}

function StatCard({ label, sublabel, count, loading, icon, accent, bg, border }: StatCardProps) {
  return (
    <Paper sx={{
      flex: 1, minWidth: 140, p: 2.5,
      border: `1px solid ${border}`,
      boxShadow: 'none',
      transition: 'box-shadow 0.2s, transform 0.2s',
      '&:hover': {
        boxShadow: `0 4px 20px ${accent}22`,
        transform: 'translateY(-1px)',
      },
    }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
        <Box sx={{
          width: 38, height: 38, bgcolor: bg,
          borderRadius: 2.5,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: accent,
        }}>
          {icon}
        </Box>
      </Box>
      {loading ? (
        <Skeleton variant="text" width={48} height={40} sx={{ mb: 0.25 }} />
      ) : (
        <Typography sx={{ fontSize: '1.85rem', fontWeight: 700, lineHeight: 1, mb: 0.5, color: 'text.primary', fontFamily: '"JetBrains Mono", monospace' }}>
          {count ?? '—'}
        </Typography>
      )}
      <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: 'text.primary', lineHeight: 1.2 }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: '0.68rem', color: 'text.secondary', mt: 0.25 }}>
        {sublabel}
      </Typography>
    </Paper>
  )
}

export function RequestListPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState<ServiceRequest[]>([])
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 })
  const [totalItems, setTotalItems] = useState(0)
  const [loading, setLoading] = useState(true)
  const [rowSelectionModel, setRowSelectionModel] = useState<GridRowSelectionModel>({ type: 'include', ids: new Set<GridRowId>() })
  const [confirmDelete, setConfirmDelete] = useState<ServiceRequest | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false)
  const [deletingBulk, setDeletingBulk] = useState(false)

  const handleDeleteConfirm = async () => {
    if (!confirmDelete) return
    setDeleting(true)
    try {
      await deleteRequest(confirmDelete.id)
      toast.success('ลบรายการสำเร็จ')
      setConfirmDelete(null)
      fetchData(paginationModel.page + 1, paginationModel.pageSize)
    } catch {
      toast.error('ไม่สามารถลบรายการได้ กรุณาลองใหม่')
    } finally {
      setDeleting(false)
    }
  }

  const handleBulkDelete = async () => {
    setDeletingBulk(true)
    try {
      const ids = Array.from(rowSelectionModel.ids) as number[]
      await Promise.all(ids.map(id => deleteRequest(id)))
      toast.success(`ลบ ${rowSelectionModel.ids.size} รายการสำเร็จ`)
      setRowSelectionModel({ type: 'include', ids: new Set<GridRowId>() })
      setConfirmBulkDelete(false)
      fetchData(paginationModel.page + 1, paginationModel.pageSize)
    } catch {
      toast.error('ไม่สามารถลบรายการได้ กรุณาลองใหม่')
    } finally {
      setDeletingBulk(false)
    }
  }

  const fetchData = useCallback(async (p: number, pageSize: number) => {
    setLoading(true)
    try {
      const res = await getRequests(p, pageSize)
      setItems(res.items)
      setTotalItems(res.totalItems)
    } catch {
      toast.error('ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData(paginationModel.page + 1, paginationModel.pageSize)
  }, [paginationModel, fetchData])

  const findCount = items.filter(i => i.type === 'find_fulltext').length
  const ithentCount = items.filter(i => i.type === 'ithenticate').length
  const bookCount = items.filter(i => i.type === 'book_delivery').length

  const columns: GridColDef<ServiceRequest>[] = [
    {
      field: 'requestNumber', headerName: 'เลขที่', width: 130,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <Typography component="span" sx={sxRequestNumberBadge}>{params.value}</Typography>
      ),
    },
    {
      field: 'title', headerName: 'หัวข้อ', flex: 1, minWidth: 200,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>{params.value}</Typography>
      ),
    },
    {
      field: 'type', headerName: 'ประเภท', width: 180,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <TypeBadge type={params.value as RequestType} />
      ),
    },
    {
      field: 'senderName', headerName: 'ผู้ส่ง', width: 150,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>{params.value}</Typography>
      ),
    },
    {
      field: 'senderEmail', headerName: 'อีเมล', width: 200,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem' }}>{params.value}</Typography>
      ),
    },
    {
      field: 'createdAt', headerName: 'วันที่', width: 120,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
          {formatThaiDate(params.value as string)}
        </Typography>
      ),
    },
    {
      field: 'actions', headerName: '', width: 90, sortable: false, filterable: false, disableColumnMenu: true,
      renderCell: (params: GridRenderCellParams<ServiceRequest>) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.75, height: '100%' }}>
          <Tooltip title="แก้ไข">
            <IconButton size="small" onClick={() => navigate(`/edit/${params.row.id}`)}
              sx={{ color: '#1a6fd4', bgcolor: '#eff6ff', '&:hover': { bgcolor: '#dbeafe' }, borderRadius: 1.5, p: 0.75 }}>
              <EditRoundedIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="ลบ">
            <IconButton size="small" onClick={() => setConfirmDelete(params.row)}
              sx={{ color: '#dc2626', bgcolor: '#fef2f2', '&:hover': { bgcolor: '#fee2e2' }, borderRadius: 1.5, p: 0.75 }}>
              <DeleteRoundedIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ]

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>

      {/* ── Page header ─────────────────────────────── */}
      <Box sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        px: { xs: 3, md: 4 },
        py: 2.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        boxShadow: '0 1px 4px rgba(15,30,53,0.05)',
      }}>
        <Box sx={{
          width: 36, height: 36, bgcolor: '#eff6ff', borderRadius: 2,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <AssignmentRoundedIcon sx={{ color: '#1a6fd4', fontSize: 20 }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.2 }}>
              รายการคำขอบริการ
            </Typography>
            {!loading && (
              <Box sx={{
                px: 1.5, py: 0.3,
                bgcolor: '#eff6ff', color: '#1d4ed8',
                border: '1px solid #bfdbfe',
                borderRadius: 2,
                fontSize: '0.72rem', fontWeight: 700,
                fontFamily: '"JetBrains Mono", monospace',
              }}>
                {totalItems}
              </Box>
            )}
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.78rem', mt: 0.2 }}>
            จัดการคำขอบริการทั้งหมดในระบบ
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => navigate('/create')}
          sx={{ whiteSpace: 'nowrap', px: 2.5, py: 1 }}
        >
          เพิ่ม Request
        </Button>
      </Box>

      {/* ── Content ─────────────────────────────────── */}
      <Box sx={{ p: { xs: 2.5, md: 4 }, flex: 1 }}>

        {/* Stat cards */}
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <StatCard
            label="คำขอทั้งหมด" sublabel="รายการในระบบ"
            count={loading ? null : totalItems} loading={loading}
            icon={<SearchRoundedIcon sx={{ fontSize: 20 }} />}
            accent="#1a6fd4" bg="#eff6ff" border="#bfdbfe"
          />
          <StatCard
            label="Find Fulltext 4U" sublabel="หน้าปัจจุบัน"
            count={loading ? null : findCount} loading={loading}
            icon={<FindInPageRoundedIcon sx={{ fontSize: 20 }} />}
            accent="#1d4ed8" bg="#eff6ff" border="#dbeafe"
          />
          <StatCard
            label="iThenticate" sublabel="หน้าปัจจุบัน"
            count={loading ? null : ithentCount} loading={loading}
            icon={<PlagiarismRoundedIcon sx={{ fontSize: 20 }} />}
            accent="#7c3aed" bg="#faf5ff" border="#ddd6fe"
          />
          <StatCard
            label="Book Delivery" sublabel="หน้าปัจจุบัน"
            count={loading ? null : bookCount} loading={loading}
            icon={<LocalShippingRoundedIcon sx={{ fontSize: 20 }} />}
            accent="#15803d" bg="#f0fdf4" border="#bbf7d0"
          />
        </Box>

        {/* Selection toolbar */}
        <Collapse in={rowSelectionModel.ids.size > 0}>
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 2,
            px: 2.5, py: 1.5, mb: 1.5,
            bgcolor: '#eff6ff', border: '1px solid #bfdbfe',
            borderRadius: 2.5,
          }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1d4ed8', flex: 1 }}>
              เลือก {rowSelectionModel.ids.size} รายการ
            </Typography>
            {rowSelectionModel.ids.size === 1 && (
              <Button size="small" variant="outlined"
                startIcon={<EditRoundedIcon sx={{ fontSize: 15 }} />}
                onClick={() => navigate(`/edit/${Array.from(rowSelectionModel.ids)[0]}`)}
                sx={{ borderColor: '#1a6fd4', color: '#1a6fd4', '&:hover': { bgcolor: '#dbeafe', borderColor: '#1a6fd4' }, py: 0.6 }}
              >
                แก้ไข
              </Button>
            )}
            <Button size="small" variant="outlined" color="error"
              startIcon={<DeleteRoundedIcon sx={{ fontSize: 15 }} />}
              onClick={() => setConfirmBulkDelete(true)} sx={{ py: 0.6 }}
            >
              ลบ {rowSelectionModel.ids.size > 1 ? `(${rowSelectionModel.ids.size})` : ''}
            </Button>
          </Box>
        </Collapse>

        {/* Table */}
        <Paper sx={{ overflow: 'hidden' }}>
          {loading && items.length === 0 ? (
            <LoadingSpinner />
          ) : items.length === 0 && !loading ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 12, gap: 2 }}>
              <Box sx={{ width: 72, height: 72, borderRadius: '50%', bgcolor: '#f0f4fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <InboxRoundedIcon sx={{ fontSize: 34, color: '#94a3b8' }} />
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.secondary', mb: 0.5 }}>ยังไม่มีรายการ</Typography>
                <Typography variant="body2" sx={{ color: 'text.disabled' }}>กดปุ่มด้านล่างเพื่อเพิ่มรายการแรก</Typography>
              </Box>
              <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => navigate('/create')} sx={{ mt: 1 }}>
                เพิ่ม Request แรก
              </Button>
            </Box>
          ) : (
            <DataGrid
              rows={items} columns={columns}
              rowCount={totalItems} loading={loading}
              paginationMode="server"
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              pageSizeOptions={[10, 25, 50]}
              checkboxSelection disableRowSelectionOnClick
              rowSelectionModel={rowSelectionModel}
              onRowSelectionModelChange={setRowSelectionModel}
              sx={{
                border: 0, height: 'auto', minHeight: 200,
                '& .MuiDataGrid-cell': { display: 'flex', alignItems: 'center' },
                '& .MuiDataGrid-row:nth-of-type(odd)': { bgcolor: '#f8fafc' },
                '& .MuiDataGrid-row:nth-of-type(even)': { bgcolor: '#ffffff' },
                '& .MuiDataGrid-row:hover': { bgcolor: '#eff6ff' },
              }}
              autoHeight
            />
          )}
        </Paper>
      </Box>

      {/* Bulk delete dialog */}
      <Dialog open={confirmBulkDelete} onClose={() => !deletingBulk && setConfirmBulkDelete(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ pt: 3.5, pb: 1.5, textAlign: 'center' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ ...sxWarningIconBox, width: 60, height: 60 }}>
              <WarningRoundedIcon sx={{ color: '#dc2626', fontSize: 30 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>ยืนยันการลบ</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>การกระทำนี้ไม่สามารถย้อนกลับได้</Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pb: 1.5 }}>
          <Box sx={{ bgcolor: '#f8fafc', border: '1px solid #e2eaf3', borderRadius: 3, p: 2.5, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              คุณต้องการลบ <strong>{rowSelectionModel.ids.size} รายการ</strong> ที่เลือกไว้ใช่หรือไม่?
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ ...sxDialogActions, flexDirection: 'column' }}>
          <Button onClick={handleBulkDelete} disabled={deletingBulk} variant="contained" color="error" fullWidth sx={{ py: 1.2 }}
            startIcon={deletingBulk ? <CircularProgress size={16} color="inherit" /> : undefined}>
            {deletingBulk ? 'กำลังลบ...' : `ยืนยันลบ ${rowSelectionModel.ids.size} รายการ`}
          </Button>
          <Button onClick={() => setConfirmBulkDelete(false)} disabled={deletingBulk} variant="outlined" color="inherit" fullWidth sx={{ py: 1.2 }}>
            ยกเลิก
          </Button>
        </DialogActions>
      </Dialog>

      {/* Single delete dialog */}
      <Dialog open={!!confirmDelete} onClose={() => !deleting && setConfirmDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ pt: 3.5, pb: 1.5, textAlign: 'center' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ ...sxWarningIconBox, width: 60, height: 60 }}>
              <WarningRoundedIcon sx={{ color: '#dc2626', fontSize: 30 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>ยืนยันการลบ</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>การกระทำนี้ไม่สามารถย้อนกลับได้</Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ pb: 1.5 }}>
          <Box sx={{ bgcolor: '#f8fafc', border: '1px solid #e2eaf3', borderRadius: 3, p: 2.5, textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.75 }}>รายการที่จะถูกลบ</Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.75 }}>{confirmDelete?.title}</Typography>
            <Typography component="span" sx={sxRequestNumberBadge}>{confirmDelete?.requestNumber}</Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ ...sxDialogActions, flexDirection: 'column' }}>
          <Button onClick={handleDeleteConfirm} disabled={deleting} variant="contained" color="error" fullWidth sx={{ py: 1.2 }}
            startIcon={deleting ? <CircularProgress size={16} color="inherit" /> : undefined}>
            {deleting ? 'กำลังลบ...' : 'ยืนยันลบ'}
          </Button>
          <Button onClick={() => setConfirmDelete(null)} disabled={deleting} variant="outlined" color="inherit" fullWidth sx={{ py: 1.2 }}>
            ยกเลิก
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
