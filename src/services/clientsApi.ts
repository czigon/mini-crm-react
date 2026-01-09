import type { Client } from '../types/Client'

const STORAGE_KEY = 'mini-crm:clients'

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function randomError() {
  return Math.random() < 0.2 // 20% de chance de erro
}

export async function fetchClients(): Promise<Client[]> {
  await delay(1000)

  if (randomError()) {
    throw new Error('Erro ao carregar clientes')
  }

  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export async function saveClients(clients: Client[]): Promise<void> {
  await delay(800)

  if (randomError()) {
    throw new Error('Erro ao salvar clientes')
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients))
}
