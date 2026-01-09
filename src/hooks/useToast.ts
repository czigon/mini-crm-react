import { useState } from 'react'

export type ToastType = 'success' | 'error'

export interface ToastMessage {
  id: number
  type: ToastType
  message: string
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  function showToast(type: ToastType, message: string) {
    const id = Date.now()

    setToasts((prev) => [...prev, { id, type, message }])

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 3000)
  }

  return {
    toasts,
    showSuccess: (msg: string) => showToast('success', msg),
    showError: (msg: string) => showToast('error', msg),
  }
}