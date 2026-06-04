<script setup lang="ts">
import type { SoundLayer } from '../types'
import { LAYER_LABELS } from '../types'

defineProps<{
  layer: SoundLayer
  volume: number
  muted: boolean
  soloed: boolean
  effectivelyMuted: boolean
}>()

const emit = defineEmits<{
  'update:volume': [value: number]
  'toggle-mute': []
  'toggle-solo': []
}>()
</script>

<template>
  <div class="mixer-channel" :class="{ dimmed: effectivelyMuted }">
    <span class="layer-name">{{ LAYER_LABELS[layer] }}</span>

    <input
      type="range"
      class="volume-slider"
      :min="0"
      :max="1"
      :step="0.01"
      :value="volume"
      @input="emit('update:volume', +($event.target as HTMLInputElement).value)"
    />

    <button
      class="btn-mute"
      :class="{ active: muted }"
      @click="emit('toggle-mute')"
    >
      M
    </button>

    <button
      class="btn-solo"
      :class="{ active: soloed }"
      @click="emit('toggle-solo')"
    >
      S
    </button>
  </div>
</template>

<style scoped>
.mixer-channel {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  transition: opacity 0.15s;
}

.mixer-channel.dimmed {
  opacity: 0.35;
}

.layer-name {
  width: 56px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.volume-slider {
  flex: 1;
}

.btn-mute,
.btn-solo {
  width: 32px;
  height: 32px;
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  color: var(--text-primary);
}

.btn-mute.active {
  background: var(--error);
  color: #fff;
}

.btn-solo.active {
  background: var(--warning);
  color: #000;
}
</style>
