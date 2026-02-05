import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { createPerson, deletePerson, getPerson, listPeople, updatePerson } from './mock'
import type { CreatePersonInput, Person, UpdatePersonInput } from './types'

const personKeys = {
  all: ['people'] as const,
  lists: () => [...personKeys.all, 'list'] as const,
  list: () => [...personKeys.lists()] as const,
  details: () => [...personKeys.all, 'detail'] as const,
  detail: (id: string) => [...personKeys.details(), id] as const
}

export const usePeople = () =>
  useQuery({
    queryKey: personKeys.list(),
    queryFn: listPeople
  })

export const usePerson = (id: string) =>
  useQuery({
    queryKey: personKeys.detail(id),
    queryFn: () => getPerson(id),
    enabled: Boolean(id)
  })

export const useCreatePerson = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreatePersonInput) => createPerson(input),
    onSuccess: (created) => {
      queryClient.setQueryData<Person[]>(personKeys.list(), (current) => {
        if (!current) return [created]
        return [created, ...current]
      })
    }
  })
}

export const useUpdatePerson = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: UpdatePersonInput) => updatePerson(input),
    onSuccess: (updated) => {
      queryClient.setQueryData<Person[]>(personKeys.list(), (current) => {
        if (!current) return [updated]
        return current.map((item) => (item.id === updated.id ? updated : item))
      })
      queryClient.setQueryData<Person>(personKeys.detail(updated.id), updated)
    }
  })
}

export const useDeletePerson = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deletePerson(id),
    onSuccess: ({ id }) => {
      queryClient.setQueryData<Person[]>(personKeys.list(), (current) => {
        if (!current) return []
        return current.filter((item) => item.id !== id)
      })
      queryClient.removeQueries({ queryKey: personKeys.detail(id) })
    }
  })
}
