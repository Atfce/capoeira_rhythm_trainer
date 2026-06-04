<script setup lang="ts">
import type { SoundLayer } from '../types'
import MixerChannel from './MixerChannel.vue'

defineProps<{
  layers: SoundLayer[]
  volumes: Record<SoundLayer, number>
  mutes: Record<SoundLayer, boolean>
  solos: Record<SoundLayer, boolean>
  effectiveMutes: Record<SoundLayer, boolean>
}>()

const emit = defineEmits<{
  'update:volume': [layer: SoundLayer, value: number]
  'toggle-mute': [layer: SoundLayer]
  'toggle-solo': [layer: SoundLayer]
}>()
</script>

<template>
  <div class="mixer-panel">
    <h3 class="section-title">Mixer</h3>
    <MixerChannel
      v-for="layer in layers"
      :key="layer"
      :layer="layer"
      :volume="volumes[layer]"
      :muted="mutes[layer]"
      :soloed="solos[layer]"
      :effectively-muted="effectiveMutes[layer]"
      @update:volume="(v: number) => emit('update:volume', layer, v)"
      @toggle-mute="emit('toggle-mute', layer)"
      @toggle-solo="emit('toggle-solo', layer)"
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
