<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const tabs = [
  { label: 'Overview', value: 'overview' },
  { label: 'Linked Flow', value: 'flow' },
  { label: 'Linked Voice Agents', value: 'voice-agents' },
]

const activeTab = ref('overview')

onMounted(() => {
  const tabParam = route.query.tab as string
  if (tabParam && tabs.some(t => t.value === tabParam)) {
    activeTab.value = tabParam
  }
})

interface LinkedVoiceAgent {
  id: string
  name: string
  version_major: number
  version_minor: number
  description: string
  status: 'Enabled' | 'Disabled'
  type: string
  last_updated: string
}

const linkedVoiceAgents = ref<LinkedVoiceAgent[]>([
  {
    id: '1',
    name: 'Caregiver Shift Offer',
    version_major: 1,
    version_minor: 0,
    description: 'Offer a shift to a caregiver and capture their decision',
    status: 'Enabled',
    type: 'User',
    last_updated: 'Apr 6, 2026, 1:15 PM',
  },
])

function handleViewVoiceAgent(voiceAgent: LinkedVoiceAgent) {
  router.push(`/agent/2/voice-agent/${voiceAgent.id}`)
}

function formatVersion(major: number, minor: number) {
  return `v${major}.${minor}`
}

function getVoiceAgentStatusClass(status: string) {
  return status === 'Enabled' ? 'status-enabled' : 'status-disabled'
}

// Voice Agent Picker Dialog
interface AvailableVoiceAgent {
  id: string
  name: string
  identifier: string
  version_major: number
  version_minor: number
  status: string
}

const showVoiceAgentPicker = ref(false)
const searchQuery = ref('')
const selectedVoiceAgentId = ref<string | null>(null)

const availableVoiceAgents = ref<AvailableVoiceAgent[]>([
  {
    id: '1',
    name: 'Caregiver Shift Offer',
    identifier: 'caregiver_shift_offer',
    version_major: 1,
    version_minor: 0,
    status: 'Published',
  },
  {
    id: '2',
    name: 'Visit Verification – Client POA',
    identifier: 'visit_verification_client_poa',
    version_major: 2,
    version_minor: 1,
    status: 'Published',
  },
  {
    id: '3',
    name: 'Call-off Capture Agent',
    identifier: 'call_off_capture_agent',
    version_major: 1,
    version_minor: 2,
    status: 'Published',
  },
  {
    id: '4',
    name: 'Bilingual Scheduling Assistant',
    identifier: 'bilingual_scheduling_assistant',
    version_major: 0,
    version_minor: 9,
    status: 'Development',
  },
  {
    id: '5',
    name: 'French Canadian Support Agent',
    identifier: 'french_canadian_support_agent',
    version_major: 0,
    version_minor: 1,
    status: 'Development',
  },
])

const filteredAvailableVoiceAgents = computed(() => {
  if (!searchQuery.value) return availableVoiceAgents.value
  const query = searchQuery.value.toLowerCase()
  return availableVoiceAgents.value.filter(
    va => va.name.toLowerCase().includes(query) || va.identifier.toLowerCase().includes(query)
  )
})

function handleAddVoiceAgent() {
  showVoiceAgentPicker.value = true
  selectedVoiceAgentId.value = null
  searchQuery.value = ''
}

function closeVoiceAgentPicker() {
  showVoiceAgentPicker.value = false
  selectedVoiceAgentId.value = null
  searchQuery.value = ''
}

function selectVoiceAgent(id: string) {
  selectedVoiceAgentId.value = id
}

function confirmVoiceAgentSelection() {
  if (!selectedVoiceAgentId.value) return
  const selected = availableVoiceAgents.value.find(va => va.id === selectedVoiceAgentId.value)
  if (selected) {
    linkedVoiceAgents.value.push({
      id: selected.id,
      name: selected.name,
      version_major: selected.version_major,
      version_minor: selected.version_minor,
      description: '',
      status: 'Enabled',
      type: 'User',
      last_updated: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }),
    })
  }
  closeVoiceAgentPicker()
}

const agent = ref({
  name: 'Vacant Visit Scheduler',
  identifier: 'vacant_visit_scheduler',
  agent_type: 'Autonomous',
  default_model: 'claude-3-5-sonnet',
  avatar_icon: 'Calendar',
  avatar_background: 'Purple',
  branches: ['V1.0', 'Austin TX', 'Houston TX', 'Allen TX'],
  description: 'This AI agent is a Caregiver Scheduling Assistant designed to efficiently manage home care agency staffing by identifying vacant visits, analyzing caregiver availability, and recommending next steps',
  status: 'Development',
  version: 'V1.0',
  updated_on: '19/10/2024, 18:16',
  updated_by: 'Administrator',
})

const modelOptions = [
  'claude-3-5-sonnet',
  'claude-3-opus',
  'gpt-4-turbo',
  'gpt-4o',
  'gemini-1.5-pro',
]

const iconOptions = [
  'Calendar',
  'User',
  'Bell',
  'Chart',
  'Clipboard',
  'Heart',
  'Star',
]

const backgroundOptions = [
  'Purple',
  'Blue',
  'Green',
  'Orange',
  'Red',
  'Gray',
]

function goBack() {
  router.push('/?tab=agents')
}

function onTabChange(tab: string) {
  activeTab.value = tab
}

function handleSave() {
  console.log('Saving agent:', agent.value)
}

function handlePublish() {
  console.log('Publish agent')
}

function removeBranch(branch: string) {
  agent.value.branches = agent.value.branches.filter(b => b !== branch)
}

function getStatusClass(status: string) {
  return status === 'Development' ? 'status-development' : 'status-published'
}
</script>

<template>
  <div class="agent-detail">
    <header class="detail-header">
      <div class="header-left">
        <button class="back-button" @click="goBack" aria-label="Go back">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 8H2M2 8L6 4M2 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <h1 class="agent-title">{{ agent.name }}</h1>
        <span :class="['status-badge', getStatusClass(agent.status)]">
          {{ agent.status }}
        </span>
      </div>
      <div class="header-right">
        <button class="more-button" aria-label="More options">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="3" cy="8" r="1.5" fill="currentColor"/>
            <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
            <circle cx="13" cy="8" r="1.5" fill="currentColor"/>
          </svg>
        </button>
        <button class="publish-button" @click="handlePublish">Publish</button>
      </div>
    </header>

    <div class="header-subtitle">
      {{ agent.agent_type }} Agent · {{ agent.version }} · Updated on {{ agent.updated_on }}, by {{ agent.updated_by }}
    </div>

    <nav class="detail-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        :class="['tab-button', { active: activeTab === tab.value }]"
        @click="onTabChange(tab.value)"
      >
        {{ tab.label }}
      </button>
    </nav>

    <main class="detail-content">
      <!-- Overview Tab -->
      <div v-if="activeTab === 'overview'" class="tab-content">
        <h2 class="content-title">Agent Properties</h2>

        <div class="form-row">
          <div class="form-field">
            <label class="field-label">
              Name <span class="required">*</span>
            </label>
            <input type="text" class="field-input" v-model="agent.name" />
            <p class="field-help">Customer facing. Use plain language and be concise.</p>
          </div>

          <div class="form-field">
            <label class="field-label">
              Identifier <span class="field-hint">(e.g. agent_name)</span> <span class="required">*</span>
            </label>
            <div class="field-with-counter">
              <input type="text" class="field-input" v-model="agent.identifier" maxlength="30" />
              <span class="char-counter">{{ agent.identifier.length }}/30</span>
            </div>
            <p class="field-help">Must start with a lowercase letter. Only lowercase letters, numbers, and underscores are allowed.</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-field">
            <label class="field-label">Agent Type</label>
            <div class="static-value">{{ agent.agent_type }}</div>
          </div>

          <div class="form-field">
            <label class="field-label">
              Default Model <span class="required">*</span>
            </label>
            <select class="field-select" v-model="agent.default_model">
              <option v-for="model in modelOptions" :key="model" :value="model">
                {{ model }}
              </option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-field">
            <label class="field-label">
              Avatar Icon <span class="required">*</span>
            </label>
            <select class="field-select" v-model="agent.avatar_icon">
              <option v-for="icon in iconOptions" :key="icon" :value="icon">
                {{ icon }}
              </option>
            </select>
          </div>

          <div class="form-field">
            <label class="field-label">
              Avatar Background <span class="required">*</span>
            </label>
            <select class="field-select" v-model="agent.avatar_background">
              <option v-for="bg in backgroundOptions" :key="bg" :value="bg">
                {{ bg }}
              </option>
            </select>
          </div>
        </div>

        <div class="form-field">
          <label class="field-label">Branch</label>
          <div class="chips-input">
            <span 
              v-for="branch in agent.branches" 
              :key="branch" 
              class="chip"
            >
              {{ branch }}
              <button class="chip-remove" @click="removeBranch(branch)">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </button>
            </span>
            <select class="chip-add">
              <option value="">Add branch...</option>
            </select>
          </div>
        </div>

        <div class="form-field">
          <label class="field-label">Description</label>
          <div class="field-with-counter textarea-counter">
            <textarea 
              class="field-textarea" 
              v-model="agent.description" 
              rows="3"
              maxlength="430"
            ></textarea>
            <span class="char-counter">{{ agent.description.length }}/430</span>
          </div>
        </div>
      </div>

      <!-- Agent Flow Tab -->
      <div v-if="activeTab === 'flow'" class="tab-content">
        <div class="placeholder-content">
          <p>Agent Flow editor coming soon...</p>
        </div>
      </div>

      <!-- Linked Voice Agents Tab -->
      <div v-if="activeTab === 'voice-agents'" class="tab-content voice-agents-tab">
        <div class="va-table-header">
          <div class="va-header-left">
            <h3 class="va-table-title">Voice Agents</h3>
            <span class="va-count">({{ linkedVoiceAgents.length }})</span>
          </div>
          <div class="va-header-right">
            <button class="va-add-button" @click="handleAddVoiceAgent">
              <span>+</span> Voice Agent
            </button>
          </div>
        </div>

        <table class="va-data-table">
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
            <tr v-for="va in linkedVoiceAgents" :key="va.id">
              <td><span class="va-name">{{ va.name }}</span></td>
              <td>{{ formatVersion(va.version_major, va.version_minor) }}</td>
              <td class="va-description">{{ va.description }}</td>
              <td>
                <span :class="['va-tag', getVoiceAgentStatusClass(va.status)]">
                  {{ va.status }}
                </span>
              </td>
              <td>{{ va.type }}</td>
              <td class="va-date">{{ va.last_updated }}</td>
              <td>
                <button class="va-view-button" @click="handleViewVoiceAgent(va)">View</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>

    <footer class="detail-footer">
      <button class="save-button" @click="handleSave">Save</button>
    </footer>

    <!-- Voice Agent Picker Dialog -->
    <div v-if="showVoiceAgentPicker" class="dialog-overlay" @click.self="closeVoiceAgentPicker">
      <div class="dialog">
        <header class="dialog-header">
          <h2 class="dialog-title">Add Voice Agent</h2>
          <button class="dialog-close" @click="closeVoiceAgentPicker" aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M13 1L1 13M1 1L13 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </header>

        <div class="dialog-search">
          <div class="search-input-wrapper">
            <svg class="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M19 19L14.65 14.65" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <input
              type="text"
              class="search-input"
              placeholder="Search voice agents..."
              v-model="searchQuery"
            />
          </div>
        </div>

        <div class="dialog-results">
          <div
            v-for="va in filteredAvailableVoiceAgents"
            :key="va.id"
            :class="['result-item', { selected: selectedVoiceAgentId === va.id }]"
            @click="selectVoiceAgent(va.id)"
          >
            <div class="result-radio">
              <div :class="['radio-circle', { active: selectedVoiceAgentId === va.id }]">
                <div v-if="selectedVoiceAgentId === va.id" class="radio-dot"></div>
              </div>
            </div>
            <div class="result-details">
              <div class="result-top">
                <span class="result-name">{{ va.name }}</span>
                <span :class="['result-status', va.status === 'Published' ? 'status-published' : 'status-development']">{{ va.status }}</span>
              </div>
              <div class="result-bottom">
                <span class="result-identifier">{{ va.identifier }}</span>
                <span class="result-separator">·</span>
                <span class="result-version">v{{ va.version_major }}.{{ va.version_minor }}</span>
              </div>
            </div>
          </div>

          <div v-if="filteredAvailableVoiceAgents.length === 0" class="no-results">
            No voice agents found
          </div>
        </div>

        <footer class="dialog-footer">
          <button class="dialog-cancel" @click="closeVoiceAgentPicker">Cancel</button>
          <button
            class="dialog-select"
            :disabled="!selectedVoiceAgentId"
            @click="confirmVoiceAgentSelection"
          >
            Select
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<style scoped>
.agent-detail {
  background-color: #f8f9fa;
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px 8px;
  background: #ffffff;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  cursor: pointer;
  color: #212529;
  flex-shrink: 0;
}

.back-button svg {
  width: 16px;
  height: 16px;
}

.back-button:hover {
  background: #f8f9fa;
}

.agent-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  color: #212529;
}

.status-badge {
  padding: 4px 10px;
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

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.more-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: transparent;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  cursor: pointer;
  color: #6c757d;
}

.more-button:hover {
  background: #f8f9fa;
}

.publish-button {
  padding: 8px 20px;
  background: #0d6efd;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.publish-button:hover {
  background: #0b5ed7;
}

.header-subtitle {
  padding: 0 24px 16px;
  background: #ffffff;
  font-size: 0.8125rem;
  color: #6c757d;
  border-bottom: 1px solid #dee2e6;
}

.detail-tabs {
  background: #ffffff;
  padding: 0 24px;
  display: flex;
  gap: 0;
  border-bottom: 1px solid #dee2e6;
}

.tab-button {
  padding: 14px 16px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #6c757d;
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
}

.tab-button:hover {
  color: #212529;
}

.tab-button.active {
  color: #0d6efd;
}

.tab-button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #0d6efd;
}

.detail-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

.tab-content {
  max-width: 900px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 24px;
}

.content-title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 24px;
  color: #212529;
}

.form-field {
  margin-bottom: 20px;
  flex: 1;
}

.form-field:last-child {
  margin-bottom: 0;
}

.form-row {
  display: flex;
  gap: 24px;
  margin-bottom: 20px;
}

.form-row:last-child {
  margin-bottom: 0;
}

.form-row .form-field {
  margin-bottom: 0;
}

.field-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #212529;
  margin-bottom: 8px;
}

.field-hint {
  font-weight: 400;
  color: #6c757d;
}

.required {
  color: #dc3545;
}

.field-with-counter {
  position: relative;
}

.char-counter {
  position: absolute;
  right: 12px;
  top: 10px;
  font-size: 0.75rem;
  color: #6c757d;
}

.textarea-counter .char-counter {
  top: auto;
  bottom: 10px;
}

.field-input,
.field-select,
.field-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #212529;
  background: #ffffff;
}

.field-with-counter .field-input {
  padding-right: 60px;
}

.field-input:focus,
.field-select:focus,
.field-textarea:focus {
  outline: none;
  border-color: #0d6efd;
  box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.15);
}

.field-textarea {
  resize: vertical;
  min-height: 80px;
}

.field-help {
  font-size: 0.75rem;
  color: #6c757d;
  margin: 6px 0 0;
}

.static-value {
  padding: 10px 0;
  font-size: 0.875rem;
  color: #212529;
}

.chips-input {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  background: #ffffff;
  min-height: 44px;
  align-items: center;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px 4px 12px;
  background: #e7f1ff;
  color: #0d6efd;
  border-radius: 16px;
  font-size: 0.8125rem;
  font-weight: 500;
}

.chip-remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  background: transparent;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  color: #0d6efd;
  padding: 0;
}

.chip-remove:hover {
  background: rgba(13, 110, 253, 0.2);
}

.chip-add {
  border: none;
  background: transparent;
  font-size: 0.8125rem;
  color: #6c757d;
  cursor: pointer;
  padding: 4px;
}

.placeholder-content {
  text-align: center;
  padding: 48px;
  color: #6c757d;
}

.detail-footer {
  display: flex;
  justify-content: flex-end;
  padding: 16px 24px;
  background: #ffffff;
  border-top: 1px solid #dee2e6;
}

.save-button {
  padding: 10px 24px;
  background: #0d6efd;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.save-button:hover {
  background: #0b5ed7;
}

/* Linked Voice Agents Tab Styles */
.voice-agents-tab {
  padding: 0 !important;
  max-width: none;
}

.va-table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #dee2e6;
}

.va-header-left {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.va-table-title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: #212529;
}

.va-count {
  font-size: 1rem;
  color: #6c757d;
}

.va-header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.va-add-button {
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

.va-add-button:hover {
  background: #0b5ed7;
}

.va-data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.va-data-table thead th {
  background: #f8f9fa;
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  color: #6c757d;
  border-bottom: 1px solid #dee2e6;
  white-space: nowrap;
}

.va-data-table tbody td {
  padding: 12px 16px;
  border-bottom: 1px solid #dee2e6;
  vertical-align: middle;
}

.va-data-table tbody tr:hover {
  background: #f8f9fa;
}

.va-data-table tbody tr:last-child td {
  border-bottom: none;
}

.va-name {
  font-weight: 500;
  color: #212529;
}

.va-description {
  max-width: 300px;
  color: #6c757d;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.va-tag {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-enabled {
  background: #d1e7dd;
  color: #0f5132;
}

.status-disabled {
  background: #e9ecef;
  color: #495057;
}

.va-date {
  color: #6c757d;
}

.va-view-button {
  padding: 6px 16px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.8125rem;
  cursor: pointer;
}

.va-view-button:hover {
  background: #f8f9fa;
}

/* Voice Agent Picker Dialog Styles */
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
  border-radius: 8px 8px 0 0;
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

.dialog-search {
  padding: 12px 24px;
  border-bottom: 1px solid #eaedf0;
}

.search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  background: #ffffff;
  border: 1px solid #dfe2e7;
  border-radius: 6px;
  height: 32px;
}

.search-icon {
  flex-shrink: 0;
  color: #68778d;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #495057;
  background: transparent;
}

.search-input::placeholder {
  color: #68778d;
}

.dialog-results {
  flex: 1;
  overflow-y: auto;
  max-height: 400px;
}

.result-item {
  display: flex;
  gap: 8px;
  padding: 12px 24px;
  cursor: pointer;
  background: #ffffff;
}

.result-item:hover {
  background: #f8f9fa;
}

.result-item.selected {
  background: #f3f5f7;
}

.result-radio {
  flex-shrink: 0;
  padding-top: 2px;
}

.radio-circle {
  width: 20px;
  height: 20px;
  border: 2px solid #ced4da;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
}

.radio-circle.active {
  border-color: #3b82f6;
  background: #3b82f6;
}

.radio-dot {
  width: 12px;
  height: 12px;
  background: #ffffff;
  border-radius: 50%;
}

.result-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.result-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.result-name {
  font-size: 16px;
  color: #2b313a;
}

.result-status {
  flex-shrink: 0;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 6px;
}

.result-status.status-published {
  background: #c0f2d0;
  color: #0c3719;
}

.result-status.status-development {
  background: #fff3cd;
  color: #664d03;
}

.result-bottom {
  display: flex;
  align-items: center;
  font-size: 12px;
  color: #4d586a;
}

.result-identifier {
  color: #4d586a;
}

.result-separator {
  margin: 0 4px;
  color: #dfe2e7;
}

.result-version {
  color: #4d586a;
}

.no-results {
  padding: 48px 24px;
  text-align: center;
  color: #6c757d;
}

.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-top: 1px solid #dfe2e7;
  background: #ffffff;
  border-radius: 0 0 6px 6px;
}

.dialog-cancel {
  padding: 8px 16px;
  background: transparent;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  color: #2b313a;
  cursor: pointer;
}

.dialog-cancel:hover {
  background: #f8f9fa;
}

.dialog-select {
  padding: 8px 16px;
  background: #1d5eed;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  color: #ffffff;
  cursor: pointer;
}

.dialog-select:hover {
  background: #1a54d4;
}

.dialog-select:disabled {
  background: #a0c4ff;
  cursor: not-allowed;
}
</style>
