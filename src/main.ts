import { createApp } from 'vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Divider from 'primevue/divider'
import Panel from 'primevue/panel'
import Tag from 'primevue/tag'
import Toolbar from 'primevue/toolbar'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import ButtonGroup from 'primevue/buttongroup'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'
import './style.css'
import App from './App.vue'
import { queryClient } from './data/queryClient'

const app = createApp(App)

app.use(PrimeVue, {
  unstyled: false,
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.dark',
      cssLayer: {
        name: 'primevue',
        order: 'base, primevue, utilities'
      }
    }
  }
})
app.use(VueQueryPlugin, { queryClient })
app.component('Button', Button)
app.component('Card', Card)
app.component('Divider', Divider)
app.component('Panel', Panel)
app.component('Tag', Tag)
app.component('Toolbar', Toolbar)
app.component('DataTable', DataTable)
app.component('Column', Column)
app.component('InputText', InputText)
app.component('Dropdown', Dropdown)
app.component('ButtonGroup', ButtonGroup)
app.component('IconField', IconField)
app.component('InputIcon', InputIcon)

app.mount('#app')
