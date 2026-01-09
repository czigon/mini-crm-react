import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Client } from '../types/Client'

interface ClientFormProps {
  clientToEdit: Client | null
  onSaveClient: (client: Client) => void
}

export function ClientForm({
  clientToEdit,
  onSaveClient,
}: ClientFormProps) {
  const [name, setName] = useState(clientToEdit?.name ?? '')
  const [email, setEmail] = useState(clientToEdit?.email ?? '')
  const [phone, setPhone] = useState(clientToEdit?.phone ?? '')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    onSaveClient({
      id: clientToEdit?.id ?? Date.now(),
      name,
      email,
      phone,
    })

    setName('')
    setEmail('')
    setPhone('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 grid grid-cols-1 md:grid-cols-4 gap-3"
    >
      <input
        className="border rounded-lg px-3 py-2"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="border rounded-lg px-3 py-2"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        className="border rounded-lg px-3 py-2"
        placeholder="Telefone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Salvar
      </button>
    </form>
  )
}