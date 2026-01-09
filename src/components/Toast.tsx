import type { ToastMessage } from '../hooks/useToast'

interface Props {
  toast: ToastMessage
}

export function Toast({ toast }: Props) {
  const base =
    'px-4 py-3 rounded shadow text-white font-medium transition-all'

  const styles =
    toast.type === 'success'
      ? 'bg-green-600'
      : 'bg-red-600'

  return (
    <div className={`${base} ${styles}`}>
      {toast.message}
    </div>
  )
}