<script setup lang="ts">
import { ref, computed } from 'vue'

interface Model {
  id: string
  name: string
  description: string
  status: 'Active' | 'Inactive' | 'Draft'
  modelId: string
  provider: string
  owner: 'User' | 'System'
}

const models = ref<Model[]>([
  {
    id: '1',
    name: 'GPT-4 - Balanced Conversationalist',
    description: 'A well-rounded version of GPT-4 Turbo that balances creativity and precision for general-purpose conversations.',
    status: 'Active',
    modelId: 'gpt-4-turbo',
    provider: 'OpenAI',
    owner: 'User',
  },
  {
    id: '2',
    name: 'Gemini - Creative Thinker',
    description: 'A high-temperature Gemini model designed for brainstorming, creative writing, and exploratory tasks.',
    status: 'Active',
    modelId: 'gemini-1.5-pro',
    provider: 'Google DeepMind',
    owner: 'User',
  },
  {
    id: '3',
    name: 'GPT-4 Turbo - Taskmaster AI',
    description: 'A low-temperature configuration ideal for structured tasks, data extraction, and precise instructions.',
    status: 'Active',
    modelId: 'gpt-4-turbo',
    provider: 'OpenAI',
    owner: 'System',
  },
  {
    id: '4',
    name: 'Claude - Autonomous Strategist',
    description: 'Designed for long-term planning, strategic reasoning, and complex multi-step problem solving.',
    status: 'Active',
    modelId: 'claude-3-opus',
    provider: 'Anthropic',
    owner: 'System',
  },
  {
    id: '5',
    name: 'Gemini - Adaptive Generalist',
    description: 'Balances flexibility and structured thinking, making it suitable for a wide range of enterprise applications.',
    status: 'Active',
    modelId: 'gemini-1.5-pro',
    provider: 'Google DeepMind',
    owner: 'User',
  },
  {
    id: '6',
    name: 'Titan - Autonomous Assistant',
    description: 'A structured and reliable AI model optimized for enterprise workflows and automated task management.',
    status: 'Active',
    modelId: 'titan-text-premium',
    provider: 'Amazon AWS',
    owner: 'User',
  },
])

const searchQuery = ref('')
const filterCount = ref(0)
const selectedModel = ref<Model | null>(null)
const menuRef = ref()

const filteredModels = computed(() => {
  if (!searchQuery.value) return models.value
  const query = searchQuery.value.toLowerCase()
  return models.value.filter(
    (model) =>
      model.name.toLowerCase().includes(query) ||
      model.description.toLowerCase().includes(query) ||
      model.modelId.toLowerCase().includes(query) ||
      model.provider.toLowerCase().includes(query)
  )
})

const modelCount = computed(() => filteredModels.value.length)

const menuItems = ref([
  {
    label: 'Disable',
    icon: 'pi pi-times',
    command: () => handleDisable(),
  },
  {
    label: 'Delete',
    icon: 'pi pi-trash',
    command: () => handleDelete(),
  },
])

function toggleMenu(event: Event, model: Model) {
  selectedModel.value = model
  menuRef.value.toggle(event)
}

function handleDisable() {
  if (selectedModel.value) {
    console.log('Disable model:', selectedModel.value.name)
  }
}

function handleDelete() {
  if (selectedModel.value) {
    console.log('Delete model:', selectedModel.value.name)
  }
}

function handleAddModel() {
  console.log('Add new model')
}

function handleRefresh() {
  console.log('Refresh models list')
}

function handleFilters() {
  console.log('Open filters')
}
</script>

<template>
  <div class="models-table-container">
    <div class="table-header">
      <div class="header-left">
        <h2 class="table-title">Voice Agents</h2>
        <span class="model-count">({{ modelCount }})</span>
      </div>
      <div class="header-right">
        <span class="p-input-icon-left search-wrapper">
          <i class="pi pi-search" />
          <AcInputText
            v-model="searchQuery"
            placeholder="Find Voice Agent"
            class="search-input"
          />
        </span>
        <AcButton
          class="p-button-outlined filters-button"
          @click="handleFilters"
        >
          <i class="pi pi-filter" />
          <span>Filters</span>
          <AcBadge :value="filterCount" class="filter-badge" />
        </AcButton>
        <AcButton
          icon="pi pi-refresh"
          class="p-button-text p-button-rounded refresh-button"
          @click="handleRefresh"
          aria-label="Refresh"
        />
        <AcButton
          icon="pi pi-plus"
          label="Voice Agent"
          class="add-button"
          @click="handleAddModel"
        />
      </div>
    </div>

    <AcDataTable
      :value="filteredModels"
      class="models-data-table"
      responsiveLayout="scroll"
    >
      <AcColumn field="name" header="Name" style="min-width: 220px">
        <template #body="slotProps">
          <span class="model-name">{{ slotProps.data.name }}</span>
        </template>
      </AcColumn>
      <AcColumn field="description" header="Description" style="min-width: 300px">
        <template #body="slotProps">
          <span class="model-description">{{ slotProps.data.description }}</span>
        </template>
      </AcColumn>
      <AcColumn field="status" header="Status" style="width: 100px">
        <template #body="slotProps">
          <AcTag
            :severity="slotProps.data.status === 'Active' ? 'success' : slotProps.data.status === 'Inactive' ? 'warning' : 'info'"
            :value="slotProps.data.status"
            class="status-tag"
          />
        </template>
      </AcColumn>
      <AcColumn field="modelId" header="Model ID" style="min-width: 140px">
        <template #body="slotProps">
          <span class="model-id">{{ slotProps.data.modelId }}</span>
        </template>
      </AcColumn>
      <AcColumn field="provider" header="Provider" style="min-width: 130px" />
      <AcColumn field="owner" header="Owner" style="width: 90px" />
      <AcColumn header="" style="width: 120px" class="actions-column">
        <template #body="slotProps">
          <div class="action-buttons">
            <AcButton
              label="View"
              class="p-button-outlined view-button"
              @click="toggleMenu($event, slotProps.data)"
            >
              <span>View</span>
              <i class="pi pi-chevron-down" />
            </AcButton>
          </div>
        </template>
      </AcColumn>
    </AcDataTable>

    <AcMenu ref="menuRef" :model="menuItems" :popup="true" class="model-actions-menu" />
  </div>
</template>

<style scoped>
.models-table-container {
  background-color: var(--surface-card, #ffffff);
  border: 1px solid var(--surface-border, #dee2e6);
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 16px;
  border-bottom: 1px solid var(--surface-border, #dee2e6);
}

.header-left {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.table-title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: var(--text-color, #212529);
}

.model-count {
  font-size: 1rem;
  color: var(--text-color-secondary, #6c757d);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-wrapper {
  position: relative;
}

.search-wrapper i {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-color-secondary, #6c757d);
  z-index: 1;
}

:deep(.search-input) {
  padding-left: 36px;
  width: 180px;
}

:deep(.filters-button) {
  display: flex;
  align-items: center;
  gap: 6px;
}

:deep(.filter-badge) {
  background: var(--surface-200, #e9ecef);
  color: var(--text-color, #212529);
  font-size: 0.75rem;
  min-width: 20px;
  height: 20px;
  line-height: 20px;
}

:deep(.refresh-button) {
  color: var(--text-color-secondary, #6c757d);
}

:deep(.add-button) {
  background: var(--primary-color, #0d6efd);
}

:deep(.models-data-table) {
  width: 100%;
}

:deep(.models-data-table .p-datatable-thead > tr > th) {
  background: var(--surface-50, #f8f9fa);
  padding: 14px 16px;
  font-weight: 500;
  color: var(--text-color-secondary, #6c757d);
  font-size: 0.875rem;
  border: none;
  border-bottom: 1px solid var(--surface-border, #dee2e6);
}

:deep(.models-data-table .p-datatable-tbody > tr > td) {
  padding: 12px 16px;
  border: none;
  border-bottom: 1px solid var(--surface-border, #dee2e6);
  vertical-align: middle;
}

:deep(.models-data-table .p-datatable-tbody > tr:last-child > td) {
  border-bottom: none;
}

:deep(.models-data-table .p-datatable-tbody > tr:hover) {
  background: var(--surface-hover, #f1f3f5);
}

.model-name {
  font-weight: 500;
  color: var(--text-color, #212529);
}

.model-description {
  color: var(--text-color-secondary, #6c757d);
  font-size: 0.875rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.model-id {
  font-family: monospace;
  font-size: 0.875rem;
  color: var(--text-color-secondary, #6c757d);
}

:deep(.status-tag) {
  font-size: 0.75rem;
  padding: 4px 8px;
}

.action-buttons {
  display: flex;
  justify-content: flex-end;
}

:deep(.view-button) {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  font-size: 0.875rem;
}

:deep(.view-button i) {
  font-size: 0.75rem;
}

:deep(.model-actions-menu) {
  min-width: 140px;
}

:deep(.model-actions-menu .p-menuitem-link) {
  padding: 10px 16px;
}

:deep(.model-actions-menu .p-menuitem-icon) {
  margin-right: 8px;
}
</style>
