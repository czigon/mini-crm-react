import type{ Client } from '../types/Client'

interface ClientCardProps {
  client: Client
  onEdit: (client: Client) => void
  onRequestDelete: (client: Client) => void
}

export function ClientCard({
  client,
  onEdit,
  onRequestDelete,
}: ClientCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-5 flex justify-between items-center">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">
          {client.name}
        </h3>
        <p className="text-sm text-gray-500">{client.email}</p>
        <p className="text-sm text-gray-500">{client.phone}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onEdit(client)}
          className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100"
        >
          Editar
        </button>

        <button
          onClick={() => onRequestDelete(client)}
          className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Remover
        </button>
      </div>
    </div>
  )
}