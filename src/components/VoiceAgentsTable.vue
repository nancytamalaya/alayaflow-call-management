<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface VoiceAgent {
  id: string
  name: string
  version_major: number
  version_minor: number
  description: string
  status: string
  type: string
  last_updated: string
}

// Dialog state
const showAddDialog = ref(false)

const newVoiceAgent = ref({
  name: '',
  identifier: '',
  description: '',
  is_agent_specific: 'no',
  priority: '2',
  entity_type: 'employee',
  is_auth_enabled: 'no',
  default_auth_methods: [] as string[],
})

const priorityOptions = [
  { value: '1', label: '1 - LOW' },
  { value: '2', label: '2 - NORMAL' },
  { value: '3', label: '3 - HIGH' },
  { value: '4', label: '4 - URGENT' },
]

const entityTypeOptions = [
  { value: 'client', label: 'Client' },
  { value: 'employee', label: 'Employee' },
]

const voiceAgents = ref<VoiceAgent[]>([
  {
    id: '1',
    name: 'Caregiver Shift Offer',
    version_major: 1,
    version_minor: 0,
    description: 'Offer a shift to a caregiver and capture their decision',
    status: 'Published',
    type: 'User',
    last_updated: 'Apr 6, 2026, 1:15 PM',
  },
  {
    id: '2',
    name: 'Visit Verification – Client POA',
    version_major: 2,
    version_minor: 1,
    description: 'Verifies completed visits with clients or POA contacts',
    status: 'Published',
    type: 'User',
    last_updated: 'Apr 5, 2026, 3:30 PM',
  },
  {
    id: '3',
    name: 'Call-off Capture Agent',
    version_major: 1,
    version_minor: 2,
    description: 'Handles employee call-off reporting and documentation',
    status: 'Published',
    type: 'System',
    last_updated: 'Apr 3, 2026, 9:00 AM',
  },
  {
    id: '4',
    name: 'Bilingual Scheduling Assistant',
    version_major: 0,
    version_minor: 9,
    description: 'Spanish-English agent for scheduling coordination',
    status: 'Development',
    type: 'User',
    last_updated: 'Mar 30, 2026, 2:45 PM',
  },
  {
    id: '5',
    name: 'French Canadian Support Agent',
    version_major: 0,
    version_minor: 1,
    description: 'Voice agent for French Canadian markets',
    status: 'Development',
    type: 'User',
    last_updated: 'Mar 23, 2026, 11:00 AM',
  },
  {
    id: '6',
    name: 'Emergency Escalation Agent',
    version_major: 3,
    version_minor: 0,
    description: 'High-priority agent for urgent care escalations',
    status: 'Retired',
    type: 'System',
    last_updated: 'Apr 6, 2026, 10:30 AM',
  },
])

const searchQuery = ref('')
const filterCount = ref(0)

const filteredAgents = computed(() => {
  if (!searchQuery.value) return voiceAgents.value
  const query = searchQuery.value.toLowerCase()
  return voiceAgents.value.filter(
    (agent) =>
      agent.name.toLowerCase().includes(query) ||
      agent.description.toLowerCase().includes(query)
  )
})

const agentCount = computed(() => filteredAgents.value.length)

function handleAddAgent() {
  showAddDialog.value = true
  newVoiceAgent.value = {
    name: '',
    identifier: '',
    description: '',
    is_agent_specific: 'no',
    priority: '2',
    entity_type: 'employee',
    is_auth_enabled: 'no',
    default_auth_methods: [],
  }
}

function closeAddDialog() {
  showAddDialog.value = false
}

function handleCreate() {
  console.log('Creating voice agent:', newVoiceAgent.value)
  showAddDialog.value = false
}

function handleRefresh() {
  console.log('Refresh list')
}

function handleFilters() {
  console.log('Open filters')
}

function handleView(agent: VoiceAgent) {
  router.push(`/voice-agent/${agent.id}`)
}

function getStatusClass(status: string) {
  switch (status) {
    case 'Published': return 'status-published'
    case 'Development': return 'status-development'
    case 'Retired': return 'status-retired'
    default: return ''
  }
}

function formatVersion(major: number, minor: number) {
  return `v${major}.${minor}`
}
</script>

<template>
  <div class="voice-agents-container">
    <div class="table-header">
      <div class="header-left">
        <h2 class="table-title">Voice Agents</h2>
        <span class="agent-count">({{ agentCount }})</span>
      </div>
      <div class="header-right">
        <div class="search-wrapper">
          <i class="pi pi-search"></i>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Find Voice Agent"
            class="search-input"
          />
        </div>
        <button class="filters-button" @click="handleFilters">
          <i class="pi pi-filter"></i>
          <span>Filters</span>
          <span class="filter-count">{{ filterCount }}</span>
        </button>
        <button class="icon-button" @click="handleRefresh" aria-label="Refresh">
          <i class="pi pi-refresh"></i>
        </button>
        <button class="add-button" @click="handleAddAgent">
          <span>+</span> Voice Agent
        </button>
      </div>
    </div>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Version</th>
            <th>Description</th>
            <th>Status</th>
            <th>Type</th>
            <th>Last Updated</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="agent in filteredAgents" :key="agent.id">
            <td>
              <span class="agent-name">{{ agent.name }}</span>
            </td>
            <td>{{ formatVersion(agent.version_major, agent.version_minor) }}</td>
            <td class="description-cell">{{ agent.description }}</td>
            <td><span :class="['tag', getStatusClass(agent.status)]">{{ agent.status }}</span></td>
            <td>{{ agent.type }}</td>
            <td class="text-muted">{{ agent.last_updated }}</td>
            <td>
              <button class="view-button" @click="handleView(agent)">View</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Add Voice Agent Dialog -->
    <div v-if="showAddDialog" class="dialog-overlay" @click.self="closeAddDialog">
      <div class="dialog">
        <header class="dialog-header">
          <h2 class="dialog-title">Add Voice Agent</h2>
          <button class="dialog-close" @click="closeAddDialog" aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </header>

        <div class="dialog-content">
          <!-- Section 1: Setup -->
          <div class="form-section">
            <h3 class="section-title">1. Setup</h3>
            
            <div class="form-field">
              <label class="field-label">Name <span class="required">*</span></label>
              <input type="text" class="field-input" v-model="newVoiceAgent.name" placeholder="e.g. Caregiver Shift Offer" />
            </div>

            <div class="form-field">
              <label class="field-label">Identifier <span class="required">*</span></label>
              <input type="text" class="field-input" v-model="newVoiceAgent.identifier" placeholder="e.g. caregiver_shift_offer" />
              <p class="field-help">Stable key shared across all versions of the voice agent.</p>
            </div>

            <div class="form-field">
              <label class="field-label">Description</label>
              <textarea class="field-textarea" v-model="newVoiceAgent.description" rows="3" placeholder="Describe the purpose of this voice agent..."></textarea>
            </div>

            <div class="form-field">
              <label class="field-label">Is Agent Specific <span class="required">*</span></label>
              <div class="radio-group">
                <label class="radio-option">
                  <input type="radio" v-model="newVoiceAgent.is_agent_specific" value="yes" />
                  <span class="radio-circle"></span>
                  <span class="radio-label">Yes</span>
                </label>
                <label class="radio-option">
                  <input type="radio" v-model="newVoiceAgent.is_agent_specific" value="no" />
                  <span class="radio-circle"></span>
                  <span class="radio-label">No</span>
                </label>
              </div>
            </div>
          </div>

          <hr class="section-divider" />

          <!-- Section 2: Parameters -->
          <div class="form-section">
            <h3 class="section-title">2. Parameters</h3>

            <div class="form-row">
              <div class="form-field">
                <label class="field-label">Priority <span class="required">*</span></label>
                <select class="field-select" v-model="newVoiceAgent.priority">
                  <option v-for="opt in priorityOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </select>
                <p class="field-help">Priority assigned to calls created from this voice agent.</p>
              </div>

              <div class="form-field">
                <label class="field-label">Entity Type <span class="required">*</span></label>
                <select class="field-select" v-model="newVoiceAgent.entity_type">
                  <option v-for="opt in entityTypeOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </select>
                <p class="field-help">Type of entity targeted by the call.</p>
              </div>
            </div>

            <div class="form-field">
              <label class="field-label">Authentication Enabled <span class="required">*</span></label>
              <div class="radio-group">
                <label class="radio-option">
                  <input type="radio" v-model="newVoiceAgent.is_auth_enabled" value="yes" />
                  <span class="radio-circle"></span>
                  <span class="radio-label">Yes</span>
                </label>
                <label class="radio-option">
                  <input type="radio" v-model="newVoiceAgent.is_auth_enabled" value="no" />
                  <span class="radio-circle"></span>
                  <span class="radio-label">No</span>
                </label>
              </div>
              <p class="field-help">Whether recipient authentication is checked during the call.</p>
            </div>
          </div>
        </div>

        <footer class="dialog-footer">
          <button class="cancel-btn" @click="closeAddDialog">Cancel</button>
          <button class="create-btn" @click="handleCreate">Create</button>
        </footer>
      </div>
    </div>
  </div>
</template>

<style scoped>
.voice-agents-container {
  background-color: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #dee2e6;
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
  color: #212529;
}

.agent-count {
  font-size: 1rem;
  color: #6c757d;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.search-wrapper i {
  position: absolute;
  left: 12px;
  color: #6c757d;
}

.search-input {
  padding: 8px 12px 8px 36px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  width: 180px;
  outline: none;
}

.search-input:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.15);
}

.filters-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  cursor: pointer;
}

.filters-button:hover {
  background: #f8f9fa;
}

.filter-count {
  background: #e9ecef;
  color: #212529;
  font-size: 0.75rem;
  min-width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  border-radius: 10px;
  padding: 0 6px;
}

.icon-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  color: #6c757d;
}

.icon-button:hover {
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

.data-table tbody tr:last-child td {
  border-bottom: none;
}

.agent-name {
  font-weight: 500;
  color: #212529;
}

.description-cell {
  max-width: 300px;
  color: #6c757d;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tag {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
}

.status-published {
  background: #d1e7dd;
  color: #0f5132;
}

.status-development {
  background: #cfe2ff;
  color: #084298;
}

.status-retired {
  background: #e9ecef;
  color: #495057;
}

.text-muted {
  color: #6c757d;
}

.view-button {
  padding: 6px 16px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.8125rem;
  cursor: pointer;
}

.view-button:hover {
  background: #f8f9fa;
}

/* Dialog Styles */
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog {
  background: #ffffff;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  width: 640px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  background: #f9fafb;
  border-radius: 6px 6px 0 0;
}

.dialog-title {
  font-size: 20px;
  font-weight: 500;
  color: #343a40;
  margin: 0;
}

.dialog-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 50px;
  cursor: pointer;
  color: #6c757d;
}

.dialog-close:hover {
  background: #e9ecef;
}

.dialog-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #212529;
  margin: 0;
}

.section-divider {
  border: none;
  border-top: 1px solid #dfe2e7;
  margin: 8px 0;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-field {
  flex: 1;
}

.field-label {
  font-size: 14px;
  font-weight: 500;
  color: #4d586a;
}

.required {
  color: #e3291c;
}

.field-input,
.field-select,
.field-textarea {
  padding: 8px 12px;
  border: 1px solid #dfe2e7;
  border-radius: 6px;
  font-size: 14px;
  color: #495057;
  background: #ffffff;
}

.field-input:focus,
.field-select:focus,
.field-textarea:focus {
  outline: none;
  border-color: #0d6efd;
  box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.15);
}

.field-input::placeholder,
.field-textarea::placeholder {
  color: #68778d;
}

.field-textarea {
  resize: vertical;
  min-height: 80px;
}

.field-help {
  font-size: 12px;
  color: #68778d;
  margin: 0;
}

.radio-group {
  display: flex;
  gap: 24px;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.radio-option input[type="radio"] {
  display: none;
}

.radio-circle {
  width: 18px;
  height: 18px;
  border: 2px solid #dfe2e7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio-option input[type="radio"]:checked + .radio-circle {
  border-color: #0d6efd;
}

.radio-option input[type="radio"]:checked + .radio-circle::after {
  content: '';
  width: 10px;
  height: 10px;
  background: #0d6efd;
  border-radius: 50%;
}

.radio-label {
  font-size: 14px;
  color: #212529;
}

.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #ffffff;
  border-top: 1px solid #dfe2e7;
}

.cancel-btn {
  padding: 8px 16px;
  background: transparent;
  border: none;
  color: #2b313a;
  font-size: 14px;
  cursor: pointer;
  border-radius: 6px;
}

.cancel-btn:hover {
  background: #f8f9fa;
}

.create-btn {
  padding: 8px 16px;
  background: #1d5eed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
}

.create-btn:hover {
  background: #0b5ed7;
}
</style>
