import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded'
import InfoRoundedIcon from '@mui/icons-material/InfoRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'

export type ToastType = 'success' | 'error' | 'info'

interface ToastState {
  id: number
  message: string
  type: ToastType
}

let toastCount = 0
const listeners: ((toasts: ToastState[]) => void)[] = []
let toastList: ToastState[] = []

function notify(ls: ((toasts: ToastState[]) => void)[], toasts: ToastState[]) {
  ls.forEach(l => l([...toasts]))
}

export const toast = {
  show(message: string, type: ToastType = 'info') {
    const id = ++toastCount
    toastList = [...toastList, { id, message, type }]
    notify(listeners, toastList)
    setTimeout(() => toast.remove(id), 3500)
  },
  success(message: string) { this.show(message, 'success') },
  error(message: string) { this.show(message, 'error') },
  info(message: string) { this.show(message, 'info') },
  remove(id: number) {
    toastList = toastList.filter(t => t.id !== id)
    notify(listeners, toastList)
  },
}

const TOAST_CONFIG = {
  success: { bg: '#f0fdf4', border: '#86efac', color: '#15803d', iconColor: '#22c55e', Icon: CheckCircleRoundedIcon },
  error:   { bg: '#fef2f2', border: '#fca5a5', color: '#b91c1c', iconColor: '#ef4444', Icon: ErrorRoundedIcon },
  info:    { bg: '#eff6ff', border: '#93c5fd', color: '#1d4ed8', iconColor: '#3b82f6', Icon: InfoRoundedIcon },
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastState[]>([])

  useEffect(() => {
    listeners.push(setToasts)
    return () => {
      const idx = listeners.indexOf(setToasts)
      if (idx > -1) listeners.splice(idx, 1)
    }
  }, [])

  return (
    <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 2000, display: 'flex', flexDirection: 'column', gap: 1.5, minWidth: 280, maxWidth: 400 }}>
      {toasts.map(t => {
        const cfg = TOAST_CONFIG[t.type]
        const { Icon } = cfg
        return (
          <Box
            key={t.id}
            className="toast-slide"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              px: 2,
              py: 1.5,
              bgcolor: cfg.bg,
              border: `1px solid ${cfg.border}`,
              borderRadius: 3,
              boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
            }}
          >
            <Icon sx={{ color: cfg.iconColor, fontSize: 22, flexShrink: 0 }} />
            <Box sx={{ flex: 1, fontSize: '0.875rem', fontWeight: 500, color: cfg.color, lineHeight: 1.4 }}>
              {t.message}
            </Box>
            <IconButton
              size="small"
              onClick={() => toast.remove(t.id)}
              sx={{ color: cfg.color, opacity: 0.6, '&:hover': { opacity: 1 }, p: 0.25, flexShrink: 0 }}
            >
              <CloseRoundedIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        )
      })}
    </Box>
  )
}
