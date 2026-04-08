<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const tabs = [
  { label: 'Setup', value: 'setup' },
  { label: 'Parameters', value: 'parameters' },
  { label: 'Schema', value: 'schema' },
]

const activeTab = ref('setup')
const showActionsMenu = ref(false)
const schemaView = ref<'overview' | 'code'>('overview')

interface SchemaProperty {
  name: string
  type: string
  description: string
  example: string | number | boolean
}

const voiceAgent = ref({
  voice_agent_id: 2232,
  identifier: 'alayacare_caregiver_shift_offer',
  name: 'Caregiver Shift Offer',
  description: 'Offer a shift to a caregiver and capture their decision',
  owner_type: 'USER',
  status: 'Published',
  version: 1,
  updated_on: '19/10/2024, 18:16',
  updated_by: 'Administrator',
  agent_context_schema: {
    agency_name: 'Hope Care Agency',
    employee_timezone: 'America/Toronto',
    employee_name: 'Isaac',
    employee_id: 22,
    visit_id: 111,
    offer_id: 1234,
    client_address: '',
    client_name: 'Mel',
    visit_type: 'Nursing',
    visit_start_by: '20251204T20:00Z',
    visit_end_by: '20251204T22:00Z',
  },
  is_agent_specific: 'no',
  agent_identifier: '',
  configuration: {
    priority: '2 - NORMAL',
    entity_type: 'employee',
    is_auth_enabled: true,
    default_auth_methods: ['phone_number', 'birth_date'],
    default_call_window_policy: {
      windows: [
        { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], start: '09:00', end: '19:00' },
        { days: ['Sat'], start: '10:00', end: '16:00' },
      ],
      block_holidays: true,
      block_working: true,
    },
    default_retry_policy: {
      max_attempts: 3,
      delay_minutes: 20,
      retry_on: ['no_answer', 'busy', 'technical_failure'],
    },
    default_voicemail_policy: {
      leave_voicemail: true,
      retry_after_voicemail: false,
    },
  },
})

const schemaContent = ref(JSON.stringify(voiceAgent.value.agent_context_schema, null, 2))

const schemaProperties = computed<SchemaProperty[]>(() => {
  const schema = voiceAgent.value.agent_context_schema
  return Object.entries(schema).map(([key, value]) => {
    let type = 'String'
    if (typeof value === 'number') type = 'Number'
    else if (typeof value === 'boolean') type = 'Boolean'
    else if (value === null) type = 'Null'
    else if (Array.isArray(value)) type = 'Array'
    else if (typeof value === 'object') type = 'Object'
    
    return {
      name: key,
      type,
      description: getPropertyDescription(key),
      example: value,
    }
  })
})

function getPropertyDescription(key: string): string {
  const descriptions: Record<string, string> = {
    agency_name: 'Name of the home care agency making the call',
    employee_timezone: 'Timezone of the employee for scheduling purposes',
    employee_name: 'First name of the caregiver being contacted',
    employee_id: 'Internal identifier for the employee record',
    visit_id: 'Unique identifier for the visit being offered',
    offer_id: 'Identifier for this specific shift offer',
    client_address: 'Address where the visit will take place',
    client_name: 'Name of the client requiring care',
    visit_type: 'Type of care service for this visit',
    visit_start_by: 'Scheduled start time of the visit (ISO 8601)',
    visit_end_by: 'Scheduled end time of the visit (ISO 8601)',
  }
  return descriptions[key] || 'Property description'
}

function handleAddProperty() {
  console.log('Add new property')
}

function toggleRetryOn(condition: string) {
  const retryOn = voiceAgent.value.configuration.default_retry_policy.retry_on
  const index = retryOn.indexOf(condition)
  if (index > -1) {
    retryOn.splice(index, 1)
  } else {
    retryOn.push(condition)
  }
}

function updateWindowDays(windowIndex: number, event: Event) {
  const select = event.target as HTMLSelectElement
  const selectedDays = Array.from(select.selectedOptions).map(opt => opt.value)
  const window = voiceAgent.value.configuration.default_call_window_policy.windows[windowIndex]
  if (window) {
    window.days = selectedDays
  }
}

function addWindow() {
  voiceAgent.value.configuration.default_call_window_policy.windows.push({
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    start: '09:00',
    end: '17:00',
  })
}

function removeWindow(index: number) {
  if (voiceAgent.value.configuration.default_call_window_policy.windows.length > 1) {
    voiceAgent.value.configuration.default_call_window_policy.windows.splice(index, 1)
  }
}

const versionDisplay = computed(() => `v.${voiceAgent.value.version}`)
const ownerDisplay = computed(() => voiceAgent.value.owner_type === 'USER' ? 'User owned' : 'System owned')

function goBack() {
  router.push('/')
}

function onTabChange(tab: string) {
  activeTab.value = tab
}

function handleSave() {
  console.log('Saving voice agent:', voiceAgent.value)
}

function toggleActionsMenu() {
  showActionsMenu.value = !showActionsMenu.value
}

function closeActionsMenu() {
  showActionsMenu.value = false
}

function handleEdit() {
  closeActionsMenu()
  console.log('Edit voice agent')
}

function handleCreateNewVersion() {
  closeActionsMenu()
  console.log('Create new version')
}

function handleRetire() {
  closeActionsMenu()
  voiceAgent.value.status = 'Retired'
  console.log('Retire voice agent')
}

function handleDelete() {
  closeActionsMenu()
  console.log('Delete voice agent')
}

function getJsonLines(obj: object) {
  const json = JSON.stringify(obj, null, 2)
  return json.split('\n')
}

function getSchemaLines() {
  return schemaContent.value.split('\n')
}

function getStatusLabel(status: string) {
  return status
}

function getStatusClass(status: string) {
  if (status === 'Published') return 'status-published'
  if (status === 'Development') return 'status-development'
  if (status === 'Retired') return 'status-retired'
  return ''
}
</script>

<template>
  <div class="voice-agent-detail" @click="closeActionsMenu">
    <header class="detail-header">
      <div class="header-left">
        <button class="back-button" @click="goBack" aria-label="Go back">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 8H2M2 8L6 4M2 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <h1 class="agent-title">{{ voiceAgent.name }}</h1>
        <span :class="['status-badge', getStatusClass(voiceAgent.status)]">
          {{ getStatusLabel(voiceAgent.status) }}
        </span>
      </div>
      <div class="header-right">
        <div class="actions-menu-container" @click.stop>
          <button class="more-button" @click="toggleActionsMenu" aria-label="More options">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="3" cy="8" r="1.5" fill="currentColor"/>
              <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
              <circle cx="13" cy="8" r="1.5" fill="currentColor"/>
            </svg>
          </button>
          <div v-if="showActionsMenu" class="actions-menu">
            <button class="menu-item" @click="handleEdit">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M11.333 2.00004C11.5081 1.82494 11.716 1.68605 11.9447 1.59129C12.1735 1.49653 12.4187 1.44775 12.6663 1.44775C12.914 1.44775 13.1592 1.49653 13.388 1.59129C13.6167 1.68605 13.8246 1.82494 13.9997 2.00004C14.1748 2.17513 14.3137 2.383 14.4084 2.61178C14.5032 2.84055 14.552 3.08575 14.552 3.33337C14.552 3.58099 14.5032 3.82619 14.4084 4.05497C14.3137 4.28374 14.1748 4.49161 13.9997 4.66671L4.99967 13.6667L1.33301 14.6667L2.33301 11L11.333 2.00004Z" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Edit
            </button>
            <button class="menu-item menu-item-primary" @click="handleCreateNewVersion">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13.3333 8.66667V12.6667C13.3333 13.0203 13.1929 13.3594 12.9428 13.6095C12.6928 13.8595 12.3536 14 12 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V4C2 3.64638 2.14048 3.30724 2.39052 3.05719C2.64057 2.80714 2.97971 2.66667 3.33333 2.66667H7.33333" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10.6667 2H14V5.33333" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M6.66699 9.33333L14.0003 2" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Create New Version
            </button>
            <button class="menu-item" @click="handleRetire">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Retire
            </button>
            <button class="menu-item menu-item-danger" @click="handleDelete">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4H3.33333H14" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M5.33301 4.00004V2.66671C5.33301 2.31309 5.47348 1.97395 5.72353 1.7239C5.97358 1.47385 6.31272 1.33337 6.66634 1.33337H9.33301C9.68663 1.33337 10.0258 1.47385 10.2758 1.7239C10.5259 1.97395 10.6663 2.31309 10.6663 2.66671V4.00004M12.6663 4.00004V13.3334C12.6663 13.687 12.5259 14.0261 12.2758 14.2762C12.0258 14.5262 11.6866 14.6667 11.333 14.6667H4.66634C4.31272 14.6667 3.97358 14.5262 3.72353 14.2762C3.47348 14.0261 3.33301 13.687 3.33301 13.3334V4.00004H12.6663Z" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Delete
            </button>
          </div>
        </div>
      </div>
    </header>

    <div class="header-subtitle">
      {{ versionDisplay }} · {{ ownerDisplay }} · Updated on {{ voiceAgent.updated_on }}, by {{ voiceAgent.updated_by }}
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
      <!-- Setup Tab -->
      <div v-if="activeTab === 'setup'" class="tab-content">
        <h2 class="content-title">Voice Agent Properties</h2>

        <div class="form-field">
          <label class="field-label">
            Name <span class="required">*</span>
          </label>
          <div class="field-with-counter">
            <input type="text" class="field-input" v-model="voiceAgent.name" maxlength="30" />
            <span class="char-counter">{{ voiceAgent.name.length }}/30</span>
          </div>
        </div>

        <div class="form-field">
          <label class="field-label">
            Identifier <span class="field-hint">(e.g. alayacare_clinical_trigger)</span> <span class="required">*</span>
          </label>
          <input type="text" class="field-input field-disabled" :value="voiceAgent.identifier" disabled />
          <p class="field-help">Identifier cannot be changed once set. Contact system administrator for renaming.</p>
        </div>

        <div class="form-field">
          <label class="field-label">
            Owner Type <span class="required">*</span>
          </label>
          <select class="field-select" v-model="voiceAgent.owner_type">
            <option value="USER">User</option>
            <option value="SYSTEM">System</option>
          </select>
        </div>

        <div class="form-field">
          <label class="field-label">Description</label>
          <textarea class="field-textarea" v-model="voiceAgent.description" rows="3"></textarea>
        </div>

        <div class="form-field">
          <label class="field-label">
            Is Agent Specific <span class="required">*</span>
          </label>
          <div class="radio-group">
            <label class="radio-option">
              <input type="radio" v-model="voiceAgent.is_agent_specific" value="yes" />
              <span class="radio-circle"></span>
              <span class="radio-label">Yes</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="voiceAgent.is_agent_specific" value="no" />
              <span class="radio-circle"></span>
              <span class="radio-label">No</span>
            </label>
          </div>
          <p class="field-help">Indicates whether this voice agent is scoped to a specific agent.</p>
        </div>

        <div class="form-field" v-if="voiceAgent.is_agent_specific === 'yes'">
          <label class="field-label">
            Agent Identifier <span class="required">*</span>
          </label>
          <input type="text" class="field-input" v-model="voiceAgent.agent_identifier" />
          <p class="field-help">Identifier of the agent this voice agent is scoped to.</p>
        </div>
      </div>

      <!-- Parameters Tab -->
      <div v-if="activeTab === 'parameters'" class="tab-content">
        <h2 class="content-title">Configuration</h2>
        <p class="content-description">Configure call priority, authentication, and policies.</p>

        <div class="form-field">
          <label class="field-label">
            Priority <span class="required">*</span>
            <span class="default-badge">Default</span>
          </label>
          <select class="field-select" v-model="voiceAgent.configuration.priority">
            <option value="1 - LOW">1 - Low</option>
            <option value="2 - NORMAL">2 - Normal</option>
            <option value="3 - HIGH">3 - High</option>
            <option value="4 - URGENT">4 - Urgent</option>
          </select>
          <p class="field-help">Priority assigned to calls created from this voice agent.</p>
        </div>

        <div class="form-field">
          <label class="field-label">
            Entity Type <span class="required">*</span>
            <span class="default-badge">Default</span>
          </label>
          <select class="field-select" v-model="voiceAgent.configuration.entity_type">
            <option value="client">Client</option>
            <option value="employee">Employee</option>
          </select>
          <p class="field-help">Type of entity targeted by the call.</p>
        </div>

        <div class="form-field">
          <label class="field-label">
            Authentication Enabled <span class="required">*</span>
          </label>
          <div class="radio-group">
            <label class="radio-option">
              <input type="radio" v-model="voiceAgent.configuration.is_auth_enabled" :value="true" />
              <span class="radio-circle"></span>
              <span class="radio-label">Yes</span>
            </label>
            <label class="radio-option">
              <input type="radio" v-model="voiceAgent.configuration.is_auth_enabled" :value="false" />
              <span class="radio-circle"></span>
              <span class="radio-label">No</span>
            </label>
          </div>
          <p class="field-help">Whether recipient authentication is checked during the call.</p>
        </div>

        <div class="form-field" v-if="voiceAgent.configuration.is_auth_enabled">
          <label class="field-label">
            Default Auth Methods <span class="required">*</span>
          </label>
          <div class="chips-container">
            <span 
              v-for="method in voiceAgent.configuration.default_auth_methods" 
              :key="method" 
              class="chip"
            >
              {{ method }}
              <button class="chip-remove" @click="voiceAgent.configuration.default_auth_methods = voiceAgent.configuration.default_auth_methods.filter(m => m !== method)">
                <i class="pi pi-times"></i>
              </button>
            </span>
          </div>
          <p class="field-help">Supported authentication methods, sorted in priority order.</p>
        </div>

        <hr class="section-divider" />

        <!-- Call Window Policy Section -->
        <div class="policy-section">
          <h3 class="policy-title">Call Window Policy</h3>
          <p class="policy-description">Define allowed calling windows. Times are evaluated using the entity's local timezone.</p>

          <div class="windows-list">
            <div 
              v-for="(window, index) in voiceAgent.configuration.default_call_window_policy.windows" 
              :key="index"
              class="window-card"
            >
              <div class="window-card-header">
                <span class="window-label">Window {{ index + 1 }}</span>
                <button 
                  class="remove-window-btn"
                  @click="removeWindow(index)"
                  :disabled="voiceAgent.configuration.default_call_window_policy.windows.length <= 1"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 4H3.33333H14" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M5.33301 4.00004V2.66671C5.33301 2.31309 5.47348 1.97395 5.72353 1.7239C5.97358 1.47385 6.31272 1.33337 6.66634 1.33337H9.33301C9.68663 1.33337 10.0258 1.47385 10.2758 1.7239C10.5259 1.97395 10.6663 2.31309 10.6663 2.66671V4.00004M12.6663 4.00004V13.3334C12.6663 13.687 12.5259 14.0261 12.2758 14.2762C12.0258 14.5262 11.6866 14.6667 11.333 14.6667H4.66634C4.31272 14.6667 3.97358 14.5262 3.72353 14.2762C3.47348 14.0261 3.33301 13.687 3.33301 13.3334V4.00004H12.6663Z" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>

              <div class="window-fields">
                <div class="form-field">
                  <label class="field-label">Days</label>
                  <select 
                    class="field-select" 
                    multiple
                    :value="window.days"
                    @change="updateWindowDays(index, $event)"
                  >
                    <option value="Mon">Monday</option>
                    <option value="Tue">Tuesday</option>
                    <option value="Wed">Wednesday</option>
                    <option value="Thu">Thursday</option>
                    <option value="Fri">Friday</option>
                    <option value="Sat">Saturday</option>
                    <option value="Sun">Sunday</option>
                  </select>
                  <p class="field-help">Hold Ctrl/Cmd to select multiple days</p>
                </div>

                <div class="form-row">
                  <div class="form-field half">
                    <label class="field-label">Start Time</label>
                    <input 
                      type="time" 
                      class="field-input" 
                      v-model="window.start"
                    />
                  </div>
                  <div class="form-field half">
                    <label class="field-label">End Time</label>
                    <input 
                      type="time" 
                      class="field-input" 
                      v-model="window.end"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button class="add-window-btn" @click="addWindow">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3.33337V12.6667M3.33333 8H12.6667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            Add Window
          </button>

          <div class="window-options">
            <label class="checkbox-option">
              <input 
                type="checkbox" 
                v-model="voiceAgent.configuration.default_call_window_policy.block_holidays"
              />
              <span class="checkbox-box"></span>
              <div class="checkbox-content">
                <span class="checkbox-label">Block Holidays</span>
                <span class="checkbox-description">Do not attempt calls on holidays</span>
              </div>
            </label>
            <label class="checkbox-option">
              <input 
                type="checkbox" 
                v-model="voiceAgent.configuration.default_call_window_policy.block_working"
              />
              <span class="checkbox-box"></span>
              <div class="checkbox-content">
                <span class="checkbox-label">Block Working</span>
                <span class="checkbox-description">Do not attempt calls when entity is working or receiving service</span>
              </div>
            </label>
          </div>
        </div>

        <hr class="section-divider" />

        <!-- Retry Policy Section -->
        <div class="policy-section">
          <h3 class="policy-title">Retry Policy</h3>
          
          <div class="form-row">
            <div class="form-field half">
              <label class="field-label">
                Max Attempts <span class="required">*</span>
              </label>
              <input 
                type="number" 
                class="field-input" 
                v-model="voiceAgent.configuration.default_retry_policy.max_attempts" 
                min="1" 
                max="10"
              />
              <p class="field-help">Maximum number of call attempts (including first)</p>
            </div>
            <div class="form-field half">
              <label class="field-label">
                Delay (Minutes) <span class="required">*</span>
              </label>
              <input 
                type="number" 
                class="field-input" 
                v-model="voiceAgent.configuration.default_retry_policy.delay_minutes" 
                min="1" 
                max="60"
              />
              <p class="field-help">Delay between retry attempts</p>
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">
              Retry On <span class="required">*</span>
            </label>
            <div class="checkbox-group">
              <label class="checkbox-option">
                <input 
                  type="checkbox" 
                  :checked="voiceAgent.configuration.default_retry_policy.retry_on.includes('no_answer')"
                  @change="toggleRetryOn('no_answer')"
                />
                <span class="checkbox-box"></span>
                <span class="checkbox-label">No Answer</span>
              </label>
              <label class="checkbox-option">
                <input 
                  type="checkbox" 
                  :checked="voiceAgent.configuration.default_retry_policy.retry_on.includes('busy')"
                  @change="toggleRetryOn('busy')"
                />
                <span class="checkbox-box"></span>
                <span class="checkbox-label">Busy</span>
              </label>
              <label class="checkbox-option">
                <input 
                  type="checkbox" 
                  :checked="voiceAgent.configuration.default_retry_policy.retry_on.includes('technical_failure')"
                  @change="toggleRetryOn('technical_failure')"
                />
                <span class="checkbox-box"></span>
                <span class="checkbox-label">Technical Failure</span>
              </label>
            </div>
            <p class="field-help">Conditions that trigger a retry attempt</p>
          </div>
        </div>

        <hr class="section-divider" />

        <!-- Voicemail Policy Section -->
        <div class="policy-section">
          <h3 class="policy-title">Voicemail Policy</h3>
          
          <div class="form-field">
            <div class="checkbox-group vertical">
              <label class="checkbox-option">
                <input 
                  type="checkbox" 
                  v-model="voiceAgent.configuration.default_voicemail_policy.leave_voicemail"
                />
                <span class="checkbox-box"></span>
                <div class="checkbox-content">
                  <span class="checkbox-label">Leave Voicemail</span>
                  <span class="checkbox-description">Leave a voicemail message when voicemail is detected</span>
                </div>
              </label>
              <label class="checkbox-option">
                <input 
                  type="checkbox" 
                  v-model="voiceAgent.configuration.default_voicemail_policy.retry_after_voicemail"
                />
                <span class="checkbox-box"></span>
                <div class="checkbox-content">
                  <span class="checkbox-label">Retry After Voicemail</span>
                  <span class="checkbox-description">Continue retry attempts after reaching voicemail</span>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Schema Tab -->
      <div v-if="activeTab === 'schema'" class="tab-content schema-tab">
        <div class="schema-header">
          <div class="schema-header-left">
            <p class="schema-description">Define properties for each field in the schema.</p>
          </div>
          <div class="schema-header-right">
            <div class="schema-view-toggle">
              <button 
                :class="['toggle-btn', { active: schemaView === 'overview' }]"
                @click="schemaView = 'overview'"
              >
                Overview
              </button>
              <button 
                :class="['toggle-btn', { active: schemaView === 'code' }]"
                @click="schemaView = 'code'"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M4.66667 10.5L1.16667 7L4.66667 3.5M9.33333 3.5L12.8333 7L9.33333 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Code
              </button>
            </div>
          </div>
        </div>

        <!-- Overview View -->
        <div v-if="schemaView === 'overview'" class="schema-overview">
          <div class="properties-section">
            <h3 class="properties-title">Properties</h3>
            
            <div class="properties-list">
              <div v-for="prop in schemaProperties" :key="prop.name" class="property-card">
                <div class="property-header">
                  <div class="property-info">
                    <span class="property-name">{{ prop.name }}</span>
                    <span class="property-type">{{ prop.type }}</span>
                  </div>
                  <button class="property-menu-btn">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="3" cy="8" r="1.5" fill="currentColor"/>
                      <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
                      <circle cx="13" cy="8" r="1.5" fill="currentColor"/>
                    </svg>
                  </button>
                </div>
                <p class="property-description">{{ prop.description }}</p>
              </div>
            </div>

            <button class="add-property-btn" @click="handleAddProperty">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 3.33337V12.6667M3.33333 8H12.6667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              Add Property
            </button>
          </div>
        </div>

        <!-- Code View -->
        <div v-if="schemaView === 'code'" class="schema-code">
          <div class="schema-editor-container">
            <div class="schema-editor">
              <div class="schema-line-numbers">
                <div v-for="(line, index) in getSchemaLines()" :key="index" class="line-num">
                  {{ index + 1 }}
                </div>
              </div>
              <textarea
                v-model="schemaContent"
                class="schema-textarea"
                spellcheck="false"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="detail-footer">
      <button class="save-button" @click="handleSave">Save</button>
    </footer>
  </div>
</template>

<style scoped>
.voice-agent-detail {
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

.status-retired {
  background: #e9ecef;
  color: #495057;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.actions-menu-container {
  position: relative;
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

.actions-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 4px;
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 180px;
  z-index: 100;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 16px;
  background: none;
  border: none;
  font-size: 0.875rem;
  color: #495057;
  cursor: pointer;
  text-align: left;
}

.menu-item:hover {
  background: #f8f9fa;
}

.menu-item-primary {
  color: #1d4ed8;
}

.menu-item-primary:hover {
  background: #eff6ff;
}

.menu-item-danger {
  color: #dc3545;
}

.menu-item-danger:hover {
  background: #fff5f5;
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

.content-description {
  font-size: 0.875rem;
  color: #6c757d;
  margin: -16px 0 24px;
}

.form-field {
  margin-bottom: 20px;
}

.form-field:last-child {
  margin-bottom: 0;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-field.half {
  flex: 1;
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

.default-badge {
  padding: 2px 8px;
  background: #0d6efd;
  color: #ffffff;
  border-radius: 4px;
  font-size: 0.6875rem;
  font-weight: 500;
}

.field-with-counter {
  position: relative;
}

.char-counter {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.75rem;
  color: #6c757d;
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

.field-input.field-disabled,
.field-input:disabled {
  background: #f3f5f7;
  color: #6c757d;
  cursor: not-allowed;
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

.chips-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  background: #ffffff;
  min-height: 44px;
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

.chip-remove i {
  font-size: 0.625rem;
}

.code-editor {
  background: #ffffff;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  overflow: hidden;
}

.code-lines {
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.8125rem;
  line-height: 1.6;
}

.code-line {
  display: flex;
}

.line-number {
  width: 40px;
  padding: 0 12px;
  text-align: right;
  color: #adb5bd;
  background: #f8f9fa;
  user-select: none;
  flex-shrink: 0;
}

.line-content {
  flex: 1;
  padding: 0 12px;
  color: #212529;
  white-space: pre;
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

/* Radio Button Styles */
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
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.radio-circle {
  width: 20px;
  height: 20px;
  border: 2px solid #ced4da;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.radio-option input[type="radio"]:checked + .radio-circle {
  border-color: #3b82f6;
  background: #3b82f6;
}

.radio-option input[type="radio"]:checked + .radio-circle::after {
  content: '';
  width: 8px;
  height: 8px;
  background: #ffffff;
  border-radius: 50%;
}

.radio-label {
  font-size: 0.875rem;
  color: #212529;
}

/* Section Divider */
.section-divider {
  border: none;
  border-top: 1px solid #eaedf0;
  margin: 24px 0;
}

/* Policy Section Styles */
.policy-section {
  margin-bottom: 24px;
}

.policy-section:last-child {
  margin-bottom: 0;
}

.policy-title {
  font-size: 1rem;
  font-weight: 500;
  color: #4d586a;
  margin: 0 0 4px;
}

.policy-description {
  font-size: 0.8125rem;
  color: #68778d;
  margin: 0 0 16px;
}

/* Call Window Card Styles */
.windows-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 16px;
}

.window-card {
  background: #f9fafb;
  border: 1px solid #eaedf0;
  border-radius: 8px;
  padding: 16px;
}

.window-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.window-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #4d586a;
}

.window-fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.window-fields .form-field {
  margin-bottom: 0;
}

.window-fields .field-select[multiple] {
  height: auto;
  min-height: 80px;
}

.remove-window-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: #6c757d;
}

.remove-window-btn:hover:not(:disabled) {
  background: #fff5f5;
  color: #e3291c;
}

.remove-window-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.add-window-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #eaedf0;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #2b313a;
  cursor: pointer;
  margin-bottom: 20px;
}

.add-window-btn:hover {
  background: #dfe2e7;
}

.window-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* Checkbox Styles */
.checkbox-group {
  display: flex;
  gap: 24px;
}

.checkbox-group.vertical {
  flex-direction: column;
  gap: 16px;
}

.checkbox-option {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
}

.checkbox-option input[type="checkbox"] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.checkbox-box {
  width: 18px;
  height: 18px;
  border: 2px solid #ced4da;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
  flex-shrink: 0;
  margin-top: 1px;
}

.checkbox-option input[type="checkbox"]:checked + .checkbox-box {
  border-color: #3b82f6;
  background: #3b82f6;
}

.checkbox-option input[type="checkbox"]:checked + .checkbox-box::after {
  content: '';
  width: 10px;
  height: 6px;
  border: 2px solid #ffffff;
  border-top: none;
  border-right: none;
  transform: rotate(-45deg);
  margin-bottom: 2px;
}

.checkbox-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.checkbox-label {
  font-size: 0.875rem;
  color: #212529;
  font-weight: 500;
}

.checkbox-description {
  font-size: 0.75rem;
  color: #68778d;
}

/* Schema Tab Styles */
.schema-tab {
  padding: 0 !important;
  display: flex;
  flex-direction: column;
}

.schema-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #eaedf0;
}

.schema-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.schema-description {
  font-size: 0.875rem;
  color: #68778d;
  margin: 0;
}

.schema-header-right {
  display: flex;
  gap: 8px;
}

.schema-view-toggle {
  display: flex;
  background: #eaedf0;
  border-radius: 6px;
  padding: 2px;
}

.toggle-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: transparent;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #4d586a;
  cursor: pointer;
  transition: all 0.15s ease;
}

.toggle-btn:hover {
  color: #2b313a;
}

.toggle-btn.active {
  background: #ffffff;
  color: #2b313a;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

/* Schema Overview View */
.schema-overview {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background: #f3f5f7;
}

.properties-section {
  background: #ffffff;
  border: 1px solid #eaedf0;
  border-radius: 8px;
}

.properties-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #2b313a;
  margin: 0;
  padding: 16px 20px;
  border-bottom: 1px solid #eaedf0;
}

.properties-list {
  padding: 0;
}

.property-card {
  padding: 16px 20px;
  border-bottom: 1px solid #eaedf0;
}

.property-card:last-child {
  border-bottom: none;
}

.property-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
}

.property-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.property-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: #2b313a;
}

.property-type {
  font-size: 0.75rem;
  color: #68778d;
}

.property-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: #6c757d;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.property-card:hover .property-menu-btn {
  opacity: 1;
}

.property-menu-btn:hover {
  background: #f3f5f7;
}

.property-description {
  font-size: 0.8125rem;
  color: #68778d;
  margin: 0;
  line-height: 1.5;
}

.add-property-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 14px 20px;
  background: transparent;
  border: none;
  border-top: 1px solid #eaedf0;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1d5eed;
  cursor: pointer;
  text-align: left;
}

.add-property-btn:hover {
  background: #f9fafb;
}

/* Schema Code View */
.schema-code {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.schema-editor-container {
  flex: 1;
  padding: 16px 24px;
  min-height: 400px;
  background: #f3f5f7;
}

.schema-editor {
  display: flex;
  background: #ffffff;
  border: 1px solid #dfe2e7;
  border-radius: 6px;
  overflow: hidden;
  height: 100%;
  min-height: 350px;
}

.schema-line-numbers {
  background: #f8f9fa;
  padding: 12px 0;
  border-right: 1px solid #dfe2e7;
  min-width: 40px;
  text-align: right;
  user-select: none;
}

.line-num {
  padding: 0 12px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: #adb5bd;
}

.schema-textarea {
  flex: 1;
  padding: 12px 16px;
  border: none;
  outline: none;
  resize: none;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: #212529;
  background: transparent;
}

.schema-footer {
  display: flex;
  justify-content: space-between;
  padding: 16px 24px;
  border-top: 1px solid #eaedf0;
  background: #ffffff;
}

.schema-cancel-btn {
  padding: 8px 16px;
  background: transparent;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #2b313a;
  cursor: pointer;
}

.schema-cancel-btn:hover {
  background: #f8f9fa;
}

.schema-save-btn {
  padding: 8px 20px;
  background: #1d5eed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.schema-save-btn:hover {
  background: #1a54d4;
}
</style>
