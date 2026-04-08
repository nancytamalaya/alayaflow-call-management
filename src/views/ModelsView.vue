<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import VoiceAgentsTable from '@/components/VoiceAgentsTable.vue'
import AgentsTable from '@/components/AgentsTable.vue'

const route = useRoute()

const tabs = [
  { label: 'Agents', value: 'agents' },
  { label: 'Flows', value: 'flows' },
  { label: 'Tools', value: 'tools' },
  { label: 'Triggers', value: 'triggers' },
  { label: 'Voice Agents', value: 'calls' },
  { label: 'Models', value: 'models' },
  { label: 'Credentials', value: 'credentials' },
]

const activeTab = ref('calls')

onMounted(() => {
  const tabParam = route.query.tab as string
  if (tabParam && tabs.some(t => t.value === tabParam)) {
    activeTab.value = tabParam
  }
})

function onTabChange(tab: string) {
  activeTab.value = tab
  console.log('Tab changed to:', tab)
}
</script>

<template>
  <div class="models-view">
    <header class="page-header">
      <h1 class="page-title">AlayaFlow Studio</h1>
    </header>

    <nav class="page-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        :class="['tab-button', { active: activeTab === tab.value }]"
        @click="onTabChange(tab.value)"
      >
        {{ tab.label }}
      </button>
    </nav>

    <main class="page-content">
      <AgentsTable v-if="activeTab === 'agents'" />
      <VoiceAgentsTable v-else-if="activeTab === 'calls'" />
      
      <div v-else class="placeholder-content">
        <p>{{ tabs.find(t => t.value === activeTab)?.label }} content coming soon...</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.models-view {
  background-color: var(--surface-ground, #f8f9fa);
  min-height: 100%;
}

.page-header {
  background-color: var(--surface-card, #ffffff);
  padding: 16px 24px;
  border-bottom: 1px solid var(--surface-border, #dee2e6);
}

.page-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  color: var(--text-color, #212529);
}

.page-tabs {
  background-color: var(--surface-card, #ffffff);
  padding: 0 24px;
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--surface-border, #dee2e6);
}

.tab-button {
  padding: 14px 16px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-color-secondary, #6c757d);
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  transition: color 0.15s ease;
}

.tab-button:hover {
  color: var(--text-color, #212529);
}

.tab-button.active {
  color: var(--primary-color, #0d6efd);
}

.tab-button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--primary-color, #0d6efd);
}

.page-content {
  padding: 16px;
}

.placeholder-content {
  background-color: var(--surface-card, #ffffff);
  border: 1px solid var(--surface-border, #dee2e6);
  border-radius: 8px;
  padding: 48px;
  text-align: center;
  color: var(--text-color-secondary, #6c757d);
}
</style>
