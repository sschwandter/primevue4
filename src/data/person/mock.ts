import type { CreatePersonInput, Person, UpdatePersonInput } from './types'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

let people: Person[] = [
  { id: 'p-100', name: 'Avery Dawson', role: 'Product', active: true },
  { id: 'p-101', name: 'Riley Chen', role: 'Engineering', active: true },
  { id: 'p-102', name: 'Jordan Patel', role: 'Design', active: false }
]

const generateId = () => `p-${Math.floor(Math.random() * 900 + 100)}`

export async function listPeople(): Promise<Person[]> {
  await delay(350)
  return [...people]
}

export async function getPerson(id: string): Promise<Person> {
  await delay(250)
  const person = people.find((item) => item.id === id)
  if (!person) {
    throw new Error('Person not found')
  }
  return { ...person }
}

export async function createPerson(input: CreatePersonInput): Promise<Person> {
  await delay(300)
  const person: Person = {
    id: generateId(),
    name: input.name,
    role: input.role,
    active: true
  }
  people = [person, ...people]
  return { ...person }
}

export async function updatePerson(input: UpdatePersonInput): Promise<Person> {
  await delay(300)
  const index = people.findIndex((item) => item.id === input.id)
  if (index === -1) {
    throw new Error('Person not found')
  }
  const updated: Person = {
    ...people[index],
    ...input
  }
  people = [...people.slice(0, index), updated, ...people.slice(index + 1)]
  return { ...updated }
}

export async function deletePerson(id: string): Promise<{ id: string }> {
  await delay(250)
  const exists = people.some((item) => item.id === id)
  if (!exists) {
    throw new Error('Person not found')
  }
  people = people.filter((item) => item.id !== id)
  return { id }
}
