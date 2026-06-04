<script setup lang="ts">
import type { SoundLayer, SampleStatus as SampleStatusType } from '../types'
import { SOUND_LAYERS, LAYER_LABELS } from '../types'

defineProps<{
  statuses: Record<SoundLayer, SampleStatusType> | null
}>()
</script>

<template>
  <div class="sample-status">
    <h3 class="section-title">Samples</h3>
    <div class="status-list">
      <div
        v-for="layer in SOUND_LAYERS"
        :key="layer"
        class="status-item"
      >
        <span
          class="dot"
          :class="{
            loaded: statuses && statuses[layer]?.loaded,
            missing: statuses && statuses[layer]?.error,
            pending: !statuses,
          }"
        />
        <span class="label">{{ LAYER_LABELS[layer] }}</span>
      </div>
    </div>
    <p v-if="statuses" class="summary">
      {{ Object.values(statuses).filter((s) => s.loaded).length }} / {{ SOUND_LAYERS.length }} loaded
    </p>
  </div>
</template>

<style scoped>
.sample-status {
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

.status-list {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot.loaded {
  background: var(--success);
}

.dot.missing {
  background: var(--error);
}

.dot.pending {
  background: var(--border);
}

.label {
  font-size: 0.85rem;
}

.summary {
  margin-top: 8px;
  font-size: 0.8rem;
  color: var(--text-secondary);
}
</style>
