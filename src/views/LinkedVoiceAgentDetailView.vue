<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const linkedVoiceAgent = ref({
  // Identity & Linking
  agent_voice_agent_id: 1212,
  agent_id: 121212,
  voice_agent_id: 12121,
  voice_agent_identifier: 'caregiver_shift_offer',
  voice_agent_phone_number_id: '',
  credential_id: 232,
  status: 1,
  
  // Inherited from voice_agents (read-only reference)
  name: 'Caregiver Shift Offer',
  description: 'Offer a shift to a caregiver and capture their decision',
  owner_type: 'USER',
  version_major: 1,
  version_minor: 0,
  provider: 'elevenlabs',
  updated_on: '19/10/2024, 18:16',
  updated_by: 'Administrator',
})

function goBack() {
  router.push(`/agent/${route.params.agentId}?tab=voice-agents`)
}

function handleSave() {
  console.log('Saving linked voice agent:', linkedVoiceAgent.value)
}

function handleDisable() {
  linkedVoiceAgent.value.status = 2
  console.log('Disable linked voice agent')
}

function viewParent() {
  router.push(`/voice-agent/${linkedVoiceAgent.value.voice_agent_id}`)
}

function getStatusLabel(status: number) {
  return status === 1 ? 'Enabled' : 'Disabled'
}

function getStatusClass(status: number) {
  return status === 1 ? 'status-enabled' : 'status-disabled'
}

function getOwnerLabel(owner: string) {
  return owner === 'USER' ? 'User owned' : 'System owned'
}

const credentialOptions = [
  { value: 232, label: '232' },
  { value: 233, label: '233' },
  { value: 234, label: '234' },
]
</script>

<template>
  <div class="linked-va-detail">
    <header class="detail-header">
      <div class="header-left">
        <button class="back-button" @click="goBack" aria-label="Go back">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 8H2M2 8L6 4M2 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <h1 class="va-title">{{ linkedVoiceAgent.name }}</h1>
        <span :class="['status-badge', getStatusClass(linkedVoiceAgent.status)]">
          {{ getStatusLabel(linkedVoiceAgent.status) }}
        </span>
      </div>
      <div class="header-right">
        <button class="view-parent-button" @click="viewParent">View Parent</button>
        <button class="disable-button" @click="handleDisable">Disable</button>
      </div>
    </header>

    <div class="header-subtitle">
      v.{{ linkedVoiceAgent.version_major }} · {{ linkedVoiceAgent.provider }} · {{ getOwnerLabel(linkedVoiceAgent.owner_type) }} · Updated on {{ linkedVoiceAgent.updated_on }}, by {{ linkedVoiceAgent.updated_by }}
    </div>

    <main class="detail-content">
      <div class="tab-content">
        <h2 class="content-title">Linked Voice Agent Properties</h2>
        <p class="content-description">Configuration for this voice agent association with the current agent.</p>

        <div class="form-section">
          <div class="form-row">
            <div class="form-field">
              <label class="field-label">Name</label>
              <input type="text" class="field-input readonly" :value="linkedVoiceAgent.name" readonly />
            </div>

            <div class="form-field">
              <label class="field-label">
                Voice Agent Identifier <span class="required">*</span>
              </label>
              <input type="text" class="field-input field-disabled" :value="linkedVoiceAgent.voice_agent_identifier" disabled />
              <p class="field-help">Stable key shared across all versions of the voice agent. This field cannot be modified.</p>
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">Description</label>
            <textarea class="field-textarea readonly" :value="linkedVoiceAgent.description" readonly rows="2"></textarea>
          </div>

          <div class="form-row form-row-3">
            <div class="form-field">
              <label class="field-label">
                Voice Agent ID <span class="required">*</span>
              </label>
              <input type="text" class="field-input" v-model="linkedVoiceAgent.voice_agent_id" />
              <p class="field-help">Voice agent identifier used for both urgent and non-urgent call workflows.</p>
            </div>

            <div class="form-field">
              <label class="field-label">
                Voice Agent Phone Number ID <span class="required">*</span>
              </label>
              <input type="text" class="field-input" v-model="linkedVoiceAgent.voice_agent_phone_number_id" />
              <p class="field-help">Voice phone number identifier used for both urgent and non-urgent call workflows.</p>
            </div>

            <div class="form-field">
              <label class="field-label">
                Credential ID <span class="required">*</span>
              </label>
              <select class="field-select" v-model="linkedVoiceAgent.credential_id">
                <option v-for="opt in credentialOptions" :key="opt.value" :value="opt.value">
                  {{ opt.label }}
                </option>
              </select>
              <p class="field-help">Tenant-specific "AlayaFlow Voice Agents" AlayaFlow Credential (using API Key with xi-api-key in header).</p>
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
.linked-va-detail {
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

.va-title {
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

.status-enabled {
  background: #d1e7dd;
  color: #0f5132;
}

.status-disabled {
  background: #e9ecef;
  color: #495057;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.view-parent-button {
  padding: 8px 20px;
  background: #ffffff;
  color: #212529;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.view-parent-button:hover {
  background: #f8f9fa;
}

.disable-button {
  padding: 8px 20px;
  background: #ffffff;
  color: #212529;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.disable-button:hover {
  background: #f8f9fa;
}

.header-subtitle {
  padding: 0 24px 16px;
  background: #ffffff;
  font-size: 0.8125rem;
  color: #6c757d;
  border-bottom: 1px solid #dee2e6;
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
  margin: 0 0 4px;
  color: #212529;
}

.content-description {
  font-size: 0.875rem;
  color: #6c757d;
  margin: 0 0 24px;
}

.form-section {
  margin-bottom: 32px;
}

.form-section:last-child {
  margin-bottom: 0;
}

.section-subtitle {
  font-size: 0.875rem;
  font-weight: 600;
  color: #212529;
  margin: 0 0 4px;
}

.section-help {
  font-size: 0.8125rem;
  color: #6c757d;
  margin: 4px 0 16px;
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

.form-row-3 .form-field {
  flex: 1;
  min-width: 0;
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

.field-input.readonly,
.field-textarea.readonly {
  background: #f8f9fa;
  color: #6c757d;
}

.field-input.field-disabled {
  background: #e9ecef;
  color: #6c757d;
  cursor: not-allowed;
}

.field-textarea {
  resize: vertical;
  min-height: 60px;
}

.field-help {
  font-size: 0.75rem;
  color: #6c757d;
  margin: 6px 0 0;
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
</style>
