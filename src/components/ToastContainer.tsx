import { Toast } from './Toast'
import type { ToastMessage } from '../hooks/useToast'

interface Props {
  toasts: ToastMessage[]
}

export function ToastContainer({ toasts }: Props) {
  return (
    <div className="fixed top-5 right-5 space-y-3 z-50">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  )
}