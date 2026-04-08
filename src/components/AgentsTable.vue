<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface Agent {
  id: string
  name: string
  version: string
  status: 'Published' | 'Development'
  type: 'Autonomous' | 'Conversational'
  description: string
  last_updated: string
  iconColor: 'green' | 'blue' | 'orange'
}

const agents = ref<Agent[]>([
  {
    id: '1',
    name: 'Better Outcomes 2025 Agent',
    version: 'v1.0',
    status: 'Published',
    type: 'Autonomous',
    description: 'Better Outcomes 2025 Agent',
    last_updated: '2025-10-26 20:41',
    iconColor: 'green',
  },
  {
    id: '2',
    name: 'Vacant Visit Scheduler',
    version: 'v0.1',
    status: 'Development',
    type: 'Autonomous',
    description: 'Caregiver Scheduling Assistant for vacant visits',
    last_updated: '2025-12-11 09:20',
    iconColor: 'blue',
  },
  {
    id: '3',
    name: 'Escalation Agent',
    version: 'v0.114',
    status: 'Development',
    type: 'Autonomous',
    description: '',
    last_updated: '2026-03-18 15:46',
    iconColor: 'blue',
  },
  {
    id: '4',
    name: 'Vacant Visit Agent',
    version: 'v7.2',
    status: 'Published',
    type: 'Autonomous',
    description: 'This agent processed vacant visits',
    last_updated: '2026-03-02 20:28',
    iconColor: 'green',
  },
  {
    id: '5',
    name: 'Standard Flows Agent',
    version: 'v0.559',
    status: 'Development',
    type: 'Autonomous',
    description: '',
    last_updated: '2026-03-05 19:13',
    iconColor: 'blue',
  },
  {
    id: '6',
    name: 'Make Smash Smash Agent',
    version: 'v1.1',
    status: 'Development',
    type: 'Autonomous',
    description: 'Make Smash Smash Agent',
    last_updated: '2026-03-30 16:21',
    iconColor: 'blue',
  },
  {
    id: '7',
    name: 'Recommended Care Plan',
    version: 'v11.1',
    status: 'Published',
    type: 'Autonomous',
    description: 'This is the official care plan agent that will be',
    last_updated: '2026-03-17 14:06',
    iconColor: 'green',
  },
  {
    id: '8',
    name: 'Capacity Assessor',
    version: 'v1.0',
    status: 'Published',
    type: 'Conversational',
    description: 'Evaluates caregiver availability and authoriza...',
    last_updated: '2025-03-12 10:00',
    iconColor: 'orange',
  },
  {
    id: '9',
    name: 'Schedule Adjuster',
    version: 'v1.0',
    status: 'Published',
    type: 'Autonomous',
    description: 'Manages client onboarding, updates contact...',
    last_updated: '2025-03-12 11:30',
    iconColor: 'green',
  },
  {
    id: '10',
    name: 'Client Coordinator',
    version: 'v1.0',
    status: 'Published',
    type: 'Conversational',
    description: 'Modifies visit schedules based on changes i...',
    last_updated: '2025-03-10 09:00',
    iconColor: 'orange',
  },
])

const searchQuery = ref('')
const statusFilter = ref<'all' | 'Published' | 'Development'>('all')
const typeFilter = ref('all')

const filteredAgents = computed(() => {
  let result = agents.value

  if (statusFilter.value !== 'all') {
    result = result.filter(agent => agent.status === statusFilter.value)
  }

  if (typeFilter.value !== 'all') {
    result = result.filter(agent => agent.type === typeFilter.value)
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      agent =>
        agent.name.toLowerCase().includes(query) ||
        agent.description.toLowerCase().includes(query)
    )
  }

  return result
})

const agentCount = computed(() => filteredAgents.value.length)
const totalCount = computed(() => agents.value.length)

function handleAddAgent() {
  console.log('Create new Agent')
}

function handleInstall() {
  console.log('Install Agent')
}

function handleView(agent: Agent) {
  router.push(`/agent/${agent.id}`)
}

function setStatusFilter(status: 'all' | 'Published' | 'Development') {
  statusFilter.value = status
}

function getStatusClass(status: string) {
  return status === 'Published' ? 'status-published' : 'status-development'
}
</script>

<template>
  <div class="agents-container">
    <div class="table-header">
      <h2 class="table-title">Agents</h2>
      <div class="header-actions">
        <button class="install-button" @click="handleInstall">Install</button>
        <button class="add-button" @click="handleAddAgent">
          <span>+</span> Agent
        </button>
      </div>
    </div>

    <div class="filters-row">
      <div class="status-filters">
        <button 
          :class="['filter-btn', { active: statusFilter === 'Published' }]"
          @click="setStatusFilter('Published')"
        >
          Published
        </button>
        <button 
          :class="['filter-btn', { active: statusFilter === 'Development' }]"
          @click="setStatusFilter('Development')"
        >
          Development
        </button>
        <button 
          :class="['filter-btn', { active: statusFilter === 'all' }]"
          @click="setStatusFilter('all')"
        >
          All
        </button>
        <select class="type-dropdown" v-model="typeFilter">
          <option value="all">All Types</option>
          <option value="Autonomous">Autonomous</option>
          <option value="Conversational">Conversational</option>
        </select>
      </div>
      <div class="search-wrapper">
        <svg class="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M7.333 12.667A5.333 5.333 0 1 0 7.333 2a5.333 5.333 0 0 0 0 10.667ZM14 14l-2.9-2.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Find"
          class="search-input"
        />
      </div>
    </div>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Version</th>
            <th>Status</th>
            <th>Type</th>
            <th>Description</th>
            <th>Last Updated</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="agent in filteredAgents" :key="agent.id">
            <td>
              <div class="name-cell">
                <span :class="['agent-icon', `icon-${agent.iconColor}`]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 1L10 5H6L8 1Z" fill="currentColor"/>
                    <circle cx="8" cy="10" r="4" fill="currentColor"/>
                  </svg>
                </span>
                <span class="agent-name">{{ agent.name }}</span>
              </div>
            </td>
            <td>{{ agent.version }}</td>
            <td><span :class="['tag', getStatusClass(agent.status)]">{{ agent.status }}</span></td>
            <td>{{ agent.type }}</td>
            <td class="description-cell">{{ agent.description || '—' }}</td>
            <td class="date-cell">{{ agent.last_updated }}</td>
            <td>
              <div class="action-cell">
                <button class="view-button" @click="handleView(agent)">
                  View
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="table-footer">
      <div class="pagination-info">
        <span class="page-range">1-{{ agentCount }}</span>
        <span class="total-count">{{ totalCount }} Total</span>
      </div>
      <div class="pagination-controls">
        <button class="page-btn" disabled>«</button>
        <button class="page-btn" disabled>‹</button>
        <button class="page-btn active">1</button>
        <button class="page-btn">2</button>
        <button class="page-btn">3</button>
        <button class="page-btn">4</button>
        <button class="page-btn">5</button>
        <button class="page-btn">›</button>
        <button class="page-btn">»</button>
        <select class="rows-dropdown">
          <option>10</option>
          <option>25</option>
          <option>50</option>
        </select>
      </div>
    </div>
  </div>
</template>

<style scoped>
.agents-container {
  background-color: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 16px 12px;
}

.table-title {
  font-size: 1.125rem;
  font-weight: 600;
  margin: 0;
  color: #212529;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.install-button {
  padding: 8px 16px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  cursor: pointer;
  color: #212529;
}

.install-button:hover {
  background: #f8f9fa;
}

.add-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 16px;
  background: #0d6efd;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.add-button:hover {
  background: #0b5ed7;
}

.filters-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px 16px;
  gap: 16px;
}

.status-filters {
  display: flex;
  align-items: center;
  gap: 0;
}

.filter-btn {
  padding: 8px 16px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  font-size: 0.875rem;
  cursor: pointer;
  color: #6c757d;
}

.filter-btn:first-child {
  border-radius: 6px 0 0 6px;
}

.filter-btn:not(:first-child):not(:last-of-type) {
  border-left: none;
}

.filter-btn:nth-child(3) {
  border-radius: 0 6px 6px 0;
  border-left: none;
}

.filter-btn.active {
  background: #0d6efd;
  color: #ffffff;
  border-color: #0d6efd;
}

.type-dropdown {
  margin-left: 12px;
  padding: 8px 32px 8px 12px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 8px center;
  background-repeat: no-repeat;
  background-size: 16px;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: #6c757d;
}

.search-input {
  padding: 8px 12px 8px 36px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  width: 200px;
  outline: none;
}

.search-input:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.15);
}

.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.data-table thead th {
  background: #f8f9fa;
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  color: #6c757d;
  border-bottom: 1px solid #dee2e6;
  white-space: nowrap;
}

.data-table tbody td {
  padding: 12px 16px;
  border-bottom: 1px solid #dee2e6;
  vertical-align: middle;
}

.data-table tbody tr:hover {
  background: #f8f9fa;
}

.name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.agent-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  flex-shrink: 0;
}

.icon-green {
  background: #d1e7dd;
  color: #0f5132;
}

.icon-blue {
  background: #cfe2ff;
  color: #084298;
}

.icon-orange {
  background: #ffe5d0;
  color: #984c0c;
}

.agent-name {
  font-weight: 500;
  color: #212529;
}

.tag {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-published {
  background: #d1e7dd;
  color: #0f5132;
}

.status-development {
  background: #cfe2ff;
  color: #084298;
}

.description-cell {
  max-width: 280px;
  color: #6c757d;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.date-cell {
  color: #6c757d;
  white-space: nowrap;
}

.action-cell {
  display: flex;
  justify-content: flex-end;
}

.view-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.8125rem;
  cursor: pointer;
  color: #212529;
}

.view-button:hover {
  background: #f8f9fa;
}

.table-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-top: 1px solid #dee2e6;
}

.pagination-info {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 0.875rem;
  color: #6c757d;
}

.page-range {
  font-weight: 600;
  color: #212529;
}

.pagination-controls {
  display: flex;
  align-items: center;
  gap: 4px;
}

.page-btn {
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 0.8125rem;
  cursor: pointer;
  color: #212529;
}

.page-btn:hover:not(:disabled):not(.active) {
  background: #f8f9fa;
}

.page-btn:disabled {
  color: #adb5bd;
  cursor: not-allowed;
}

.page-btn.active {
  background: #0d6efd;
  color: #ffffff;
  border-color: #0d6efd;
}

.rows-dropdown {
  margin-left: 8px;
  padding: 6px 24px 6px 8px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 0.8125rem;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 4px center;
  background-repeat: no-repeat;
  background-size: 14px;
}
</style>
