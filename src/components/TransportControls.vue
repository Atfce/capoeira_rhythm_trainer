<script setup lang="ts">
import type { Preset } from '../types'

defineProps<{
  isPlaying: boolean
  bpm: number
  presetId: string
  presets: Preset[]
}>()

const emit = defineEmits<{
  'toggle-play': []
  'update:bpm': [value: number]
  'update:preset': [value: string]
}>()
</script>

<template>
  <div class="transport">
    <button
      class="btn-play"
      :class="{ active: isPlaying }"
      @click="emit('toggle-play')"
    >
      {{ isPlaying ? 'Stop' : 'Start' }}
    </button>

    <div class="bpm-control">
      <label>BPM</label>
      <input
        type="range"
        :min="60"
        :max="180"
        :value="bpm"
        step="1"
        @input="emit('update:bpm', +($event.target as HTMLInputElement).value)"
      />
      <span class="bpm-value">{{ bpm }}</span>
    </div>

    <div class="preset-control">
      <label>Preset</label>
      <select
        :value="presetId"
        @change="emit('update:preset', ($event.target as HTMLSelectElement).value)"
      >
        <option
          v-for="p in presets"
          :key="p.id"
          :value="p.id"
        >
          {{ p.name }}
        </option>
      </select>
    </div>
  </div>
</template>

<style scoped>
.transport {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  background: var(--bg-secondary);
  padding: 16px;
  border-radius: 10px;
}

.btn-play {
  padding: 10px 28px;
  font-size: 1rem;
  font-weight: 600;
  background: var(--accent);
  color: #fff;
  min-width: 90px;
}

.btn-play.active {
  background: var(--highlight);
}

.bpm-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bpm-control label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.bpm-control input[type='range'] {
  width: 140px;
}

.bpm-value {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  min-width: 32px;
  text-align: center;
}

.preset-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.preset-control label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

@media (max-width: 600px) {
  .transport {
    flex-direction: column;
    align-items: stretch;
  }

  .bpm-control,
  .preset-control {
    justify-content: space-between;
  }

  .bpm-control input[type='range'] {
    flex: 1;
  }
}
</style>
