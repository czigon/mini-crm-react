import  type{ Client } from '../types/Client'

interface ConfirmDeleteModalProps {
  client: Client | null
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDeleteModal({
  client,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  if (!client) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-3">
          Confirmar exclusão
        </h2>

        <p className="text-gray-600 mb-6">
          Tem certeza que deseja remover{' '}
          <strong>{client.name}</strong>?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Remover
          </button>
        </div>
      </div>
    </div>
  )
}