import { useEffect, useState } from 'react'
import type { Client } from '../types/Client'
import { fetchClients, saveClients } from '../services/fakeApi'
import { ClientForm } from '../components/ClientForm'
import { ClientCard } from '../components/ClientCard'
import { ConfirmDeleteModal } from '../components/ConfirmDeleteModal'
import { ToastContainer } from '../components/ToastContainer'
import { useToast } from '../hooks/useToast'


export function Clients() {
  const { toasts, showSuccess, showError } = useToast()
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [clientToEdit, setClientToEdit] = useState<Client | null>(null)
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null)
  const [search, setSearch] = useState('')

  // 🔹 Buscar clientes (API fake)
  useEffect(() => {
    fetchClients()
      .then(setClients)
      .catch((err) => {
      setError(err.message)
      showError(err.message) // 👈 ADICIONE ESTA LINHA
    })
      .finally(() => setLoading(false))
  }, [showError])

  // 🔹 Persistir alterações
  useEffect(() => {
    if (!loading) {
      saveClients(clients)
    }
  }, [clients, loading])

  function saveClient(client: Client) {
    setClients((prev) => {
      const exists = prev.some((c) => c.id === client.id)
      return exists
        ? prev.map((c) => (c.id === client.id ? client : c))
        : [...prev, client]
        
    })
    showSuccess('Cliente salvo com sucesso')

    setClientToEdit(null)
  }

  function confirmDelete() {
    if (!clientToDelete) return
    setClients((prev) =>
      prev.filter((c) => c.id !== clientToDelete.id)
    )
    showSuccess('Cliente removido com sucesso')
    setClientToDelete(null)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Clientes</h1>

        {loading && (
          <p className="text-blue-600 font-medium">Carregando clientes...</p>
        )}

        {error && (
          <p className="text-red-600 font-medium">{error}</p>
        )}

        {!loading && !error && (
          <>
            <ClientForm
              clientToEdit={clientToEdit}
              onSaveClient={saveClient}
            />

            <div className="mt-6 space-y-4">
              {clients.map((client) => (
                <ClientCard
                  key={client.id}
                  client={client}
                  onEdit={setClientToEdit}
                  onRequestDelete={setClientToDelete}
                />
              ))}
              
            </div>
          </>
        )}
        <ToastContainer toasts={toasts} />
      </div>

      <ConfirmDeleteModal
        client={clientToDelete}
        onCancel={() => setClientToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}