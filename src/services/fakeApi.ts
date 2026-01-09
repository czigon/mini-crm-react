import type { Client } from '../types/Client'

const STORAGE_KEY = 'clients'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchClients(): Promise<Client[]> {
  await delay(1200)

  // 🔥 20% de chance de erro
  if (Math.random() < 0.2) {
    throw new Error('Erro ao carregar clientes')
  }

  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

export async function saveClients(clients: Client[]): Promise<void> {
  await delay(500)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients))
}