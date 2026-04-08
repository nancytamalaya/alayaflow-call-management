import { createRouter, createWebHistory } from 'vue-router'
import ModelsView from '../views/ModelsView.vue'
import VoiceAgentDetailView from '../views/VoiceAgentDetailView.vue'
import AgentDetailView from '../views/AgentDetailView.vue'
import LinkedVoiceAgentDetailView from '../views/LinkedVoiceAgentDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ModelsView,
    },
    {
      path: '/voice-agent/:id',
      name: 'voice-agent-detail',
      component: VoiceAgentDetailView,
    },
    {
      path: '/agent/:id',
      name: 'agent-detail',
      component: AgentDetailView,
    },
    {
      path: '/agent/:agentId/voice-agent/:id',
      name: 'linked-voice-agent-detail',
      component: LinkedVoiceAgentDetailView,
    },
  ],
})

export default router
