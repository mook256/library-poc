import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import CircularProgress from '@mui/material/CircularProgress'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import WarningRoundedIcon from '@mui/icons-material/WarningRounded'
import { sxWarningIconBox, sxDialogActions } from '../styles/sx'

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'ยืนยัน', onConfirm, onCancel, loading }: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={!loading ? onCancel : undefined} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ pt: 3.5, pb: 1.5, textAlign: 'center' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ ...sxWarningIconBox, width: 56, height: 56 }}>
            <WarningRoundedIcon sx={{ color: '#dc2626', fontSize: 28 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>{title}</Typography>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ textAlign: 'center', pb: 1.5 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>{message}</Typography>
      </DialogContent>
      <DialogActions sx={{ ...sxDialogActions, flexDirection: 'column' }}>
        <Button
          onClick={onConfirm}
          disabled={loading}
          variant="contained"
          color="error"
          fullWidth
          sx={{ py: 1.2 }}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : undefined}
        >
          {loading ? 'กำลังดำเนินการ...' : confirmLabel}
        </Button>
        <Button onClick={onCancel} disabled={loading} variant="outlined" color="inherit" fullWidth sx={{ py: 1.2 }}>
          ยกเลิก
        </Button>
      </DialogActions>
    </Dialog>
  )
}
