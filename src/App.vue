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
        <div v-else>
          <DataTable
            v-model:filters="filters"
            :value="people"
            dataKey="id"
            stripedRows
            scrollable
            tableStyle="min-width: 48rem"
            filterDisplay="row"
            :globalFilterFields="['name', 'role', 'id']"
          >
            <template #header>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="font-semibold text-surface-700 dark:text-surface-100">People</div>
  <IconField class="w-full sm:w-64">
    <InputIcon class="pi pi-search" />
    <InputText v-model="filters.global.value" placeholder="Search" class="w-full" />
  </IconField>              </div>
            </template>

            <Column field="name" header="Name" sortable filter filterMatchMode="contains" :showFilterMenu="false">
              <template #filter="{ filterModel, filterCallback }">
                <InputText
                  v-model="filterModel.value"
                  class="w-full"
                  placeholder="Name"
                  @input="filterCallback()"
                />
              </template>
            </Column>
            <Column field="role" header="Role" sortable filter filterMatchMode="contains" :showFilterMenu="false">
              <template #filter="{ filterModel, filterCallback }">
                <Dropdown
                  v-model="filterModel.value"
                  :options="roleOptions"
                  placeholder="Role"
                  class="w-full"
                  showClear
                  @change="filterCallback()"
                />
              </template>
            </Column>
            <Column field="active" header="Status" sortable filter filterMatchMode="equals" :showFilterMenu="false">
              <template #body="{ data }">
                <Tag :value="data.active ? 'Active' : 'Inactive'" :severity="data.active ? 'success' : 'secondary'" />
              </template>
              <template #filter="{ filterModel, filterCallback }">
                <ButtonGroup>
                  <Button
                    v-for="option in statusOptions"
                    :key="option.label"
                    :label="option.label"
                    size="small"
                    :severity="option.value === true ? 'success' : option.value === false ? 'danger' : 'secondary'"
                    :outlined="filterModel.value !== option.value"
                    @click="
                      () => {
                        filterModel.value = option.value
                        filterCallback()
                      }
                    "
                  />
                </ButtonGroup>
              </template>
            </Column>
            <Column field="id" header="ID" sortable filter filterMatchMode="contains" :showFilterMenu="false">
              <template #filter="{ filterModel, filterCallback }">
                <InputText
                  v-model="filterModel.value"
                  class="w-full"
                  placeholder="ID"
                  @input="filterCallback()"
                />
              </template>
            </Column>
            <Column header="Actions" style="width: 14rem">
              <template #body="{ data }">
                <div class="flex flex-wrap gap-2">
                  <Button
                    :label="data.active ? 'Deactivate' : 'Activate'"
                    severity="secondary"
                    outlined
                    size="small"
                    :loading="updatePerson.isPending.value"
                    @click="toggleActive(data)"
                  />
                  <Button
                    label="Remove"
                    icon="pi pi-trash"
                    severity="danger"
                    outlined
                    size="small"
                    :loading="deletePerson.isPending.value"
                    @click="removePerson(data.id)"
                  />
                </div>
              </template>
            </Column>
          </DataTable>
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
const filters = ref({
  global: { value: null, matchMode: 'contains' },
  name: { value: null, matchMode: 'contains' },
  role: { value: null, matchMode: 'contains' },
  id: { value: null, matchMode: 'contains' },
  active: { value: null, matchMode: 'equals' }
})

const statusOptions = [
  { label: 'All', value: null },
  { label: 'Active', value: true },
  { label: 'Inactive', value: false }
]

const roleOptions = computed(() => {
  const roles = new Set(people.value.map((person) => person.role))
  return Array.from(roles).sort()
})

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
