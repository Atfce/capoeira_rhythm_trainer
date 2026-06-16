<script setup lang="ts">
import type { TrackId, MixerTrackState } from '../types'
import { TRACK_IDS } from '../types'
import MixerChannel from './MixerChannel.vue'

defineProps<{
  trackStates: Record<TrackId, MixerTrackState>
  effectiveMutes: Record<TrackId, boolean>
}>()

const emit = defineEmits<{
  'update:volume': [trackId: TrackId, value: number]
  'toggle-mute': [trackId: TrackId]
  'toggle-solo': [trackId: TrackId]
}>()
</script>

<template>
  <div class="mixer-panel">
    <h3 class="section-title">Mixer</h3>
    <MixerChannel
      v-for="trackId in TRACK_IDS"
      :key="trackId"
      :track-id="trackId"
      :volume="trackStates[trackId].volume"
      :muted="trackStates[trackId].muted"
      :soloed="trackStates[trackId].soloed"
      :effectively-muted="effectiveMutes[trackId]"
      @update:volume="(v: number) => emit('update:volume', trackId, v)"
      @toggle-mute="emit('toggle-mute', trackId)"
      @toggle-solo="emit('toggle-solo', trackId)"
    />
  </div>
</template>

<style scoped>
.mixer-panel {
  background: var(--bg-secondary);
  padding: 16px;
  border-radius: 10px;
}

.section-title {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 8px;
  font-weight: 600;
}
</style>
