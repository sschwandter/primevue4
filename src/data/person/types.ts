export type Person = {
  id: string
  name: string
  role: string
  active: boolean
}

export type CreatePersonInput = {
  name: string
  role: string
}

export type UpdatePersonInput = {
  id: string
  name?: string
  role?: string
  active?: boolean
}
