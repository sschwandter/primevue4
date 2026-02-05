<template>
  <main class="min-h-screen">
    <div class="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-6 px-6 py-16">
    <Toolbar>
      <template #start>
        <Tag value="PrimeVue + Tailwind" icon="pi pi-sparkles" />
      </template>
      <template #end>
        <div class="flex items-center gap-2">
          <Button
            :label="isDark ? 'Light' : 'Dark'"
            :icon="isDark ? 'pi pi-sun' : 'pi pi-moon'"
            severity="secondary"
            outlined
            @click="toggleTheme"
          />
          <Button label="Get started" icon="pi pi-arrow-right" iconPos="right" />
        </div>
      </template>
    </Toolbar>

      <Card>
        <template #title>Build fast, ship polished interfaces.</template>
        <template #content>
          <p>
            Styled mode is enabled, so PrimeVue components use the default theme styling.
            Add Tailwind utilities only when you want extra layout or custom presentation.
          </p>
        </template>
      </Card>

      <Divider />

      <Panel header="Why this stack">
        <div class="grid gap-6 sm:grid-cols-3">
          <Card v-for="feature in features" :key="feature.title">
            <template #title>{{ feature.title }}</template>
            <template #content>
              <p>{{ feature.description }}</p>
            </template>
          </Card>
        </div>
      </Panel>

      <Panel header="People (mocked TanStack Query)">
        <div class="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div class="flex items-center gap-2 text-sm">
            <Tag :value="isFetching ? 'Refreshing' : 'Idle'" :severity="isFetching ? 'info' : 'secondary'" />
            <span class="text-surface-500 dark:text-surface-300">Cache + dedupe + mutations with mocked backend.</span>
          </div>
          <div class="flex items-center gap-2">
            <Button
              label="Refetch"
              icon="pi pi-refresh"
              severity="secondary"
              outlined
              :loading="isFetching"
              @click="refetch"
            />
            <Button
              label="Add Person"
              icon="pi pi-user-plus"
              :loading="createPerson.isPending.value"
              @click="addRandomPerson"
            />
          </div>
        </div>

        <div v-if="isLoading" class="rounded border border-dashed p-6 text-center text-sm text-surface-500 dark:text-surface-300">
          Loading people…
        </div>
        <div
          v-else-if="isError"
          class="rounded border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10"
        >
          {{ (error as Error).message }}
        </div>
        <div v-else class="grid gap-4 sm:grid-cols-2">
          <Card v-for="person in people" :key="person.id">
            <template #title>
              <div class="flex items-center justify-between gap-3">
                <span>{{ person.name }}</span>
                <Tag :value="person.active ? 'Active' : 'Inactive'" :severity="person.active ? 'success' : 'secondary'" />
              </div>
            </template>
            <template #content>
              <div class="space-y-1 text-sm text-surface-600 dark:text-surface-300">
                <p><span class="font-semibold">Role:</span> {{ person.role }}</p>
                <p><span class="font-semibold">ID:</span> {{ person.id }}</p>
              </div>
            </template>
            <template #footer>
              <div class="flex flex-wrap gap-2">
                <Button
                  :label="person.active ? 'Deactivate' : 'Activate'"
                  severity="secondary"
                  outlined
                  :loading="updatePerson.isPending.value"
                  @click="toggleActive(person)"
                />
                <Button
                  label="Remove"
                  icon="pi pi-trash"
                  severity="danger"
                  outlined
                  :loading="deletePerson.isPending.value"
                  @click="removePerson(person.id)"
                />
              </div>
            </template>
          </Card>
        </div>
      </Panel>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useCreatePerson, useDeletePerson, usePeople, useUpdatePerson } from './data/person'
import type { Person } from './data/person/types'

const features = [
  {
    title: 'Styled Mode',
    description: 'PrimeVue themes and tokens handle component styling by default.'
  },
  {
    title: 'Token Utilities',
    description: 'Tailwind can consume PrimeVue tokens when you want to layer custom layout.'
  },
  {
    title: 'PrimeVue Components',
    description: 'Keep rich UI behavior while styling stays consistent and accessible.'
  }
]

const isDark = ref(true)

const applyTheme = () => {
  document.documentElement.classList.toggle('dark', isDark.value)
}

const toggleTheme = () => {
  isDark.value = !isDark.value
}

onMounted(() => {
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') {
    isDark.value = stored === 'dark'
  } else if (window.matchMedia) {
    isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  applyTheme()
})

watch(isDark, (value) => {
  applyTheme()
  localStorage.setItem('theme', value ? 'dark' : 'light')
})

const namePool = ['Quinn', 'Morgan', 'Harper', 'Sage', 'Rowan', 'Parker', 'Drew', 'Blair']
const rolePool = ['Engineering', 'Design', 'Product', 'Data', 'Marketing']

const { data, isLoading, isError, error, refetch, isFetching } = usePeople()
const createPerson = useCreatePerson()
const updatePerson = useUpdatePerson()
const deletePerson = useDeletePerson()

const people = computed(() => data.value ?? [])

const addRandomPerson = () => {
  const name = namePool[Math.floor(Math.random() * namePool.length)]
  const role = rolePool[Math.floor(Math.random() * rolePool.length)]
  createPerson.mutate({ name, role })
}

const toggleActive = (person: Person) => {
  updatePerson.mutate({ id: person.id, active: !person.active })
}

const removePerson = (id: string) => {
  deletePerson.mutate(id)
}
</script>
