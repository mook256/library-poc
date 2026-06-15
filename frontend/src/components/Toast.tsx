import { useEffect, useState } from 'react'

export type ToastType = 'success' | 'error' | 'info'

interface ToastProps {
  message: string
  type: ToastType
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(onClose, 300)
    }, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  const colors = {
    success: 'bg-emerald-600 border-emerald-700',
    error: 'bg-red-600 border-red-700',
    info: 'bg-primary-500 border-primary-700',
  }

  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  }

  return (
    <div
      className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl text-white shadow-xl border transition-all duration-300 ${colors[type]} ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
    >
      <span>{icons[type]}</span>
      <p className="text-sm font-medium">{message}</p>
      <button onClick={() => { setVisible(false); setTimeout(onClose, 300) }} className="ml-2 opacity-70 hover:opacity-100">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

interface ToastState {
  id: number
  message: string
  type: ToastType
}

let toastCount = 0
const listeners: ((toasts: ToastState[]) => void)[] = []
let toastList: ToastState[] = []

function notify(listeners: ((toasts: ToastState[]) => void)[], toasts: ToastState[]) {
  listeners.forEach(l => l([...toasts]))
}

export const toast = {
  show(message: string, type: ToastType = 'info') {
    const id = ++toastCount
    toastList = [...toastList, { id, message, type }]
    notify(listeners, toastList)
  },
  success(message: string) { this.show(message, 'success') },
  error(message: string) { this.show(message, 'error') },
  info(message: string) { this.show(message, 'info') },
  remove(id: number) {
    toastList = toastList.filter(t => t.id !== id)
    notify(listeners, toastList)
  },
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
    <div className="fixed top-0 right-0 z-50 flex flex-col gap-2 p-6">
      {toasts.map(t => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => toast.remove(t.id)} />
      ))}
    </div>
  )
}
