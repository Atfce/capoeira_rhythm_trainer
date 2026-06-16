<script setup lang="ts">
import type { SampleId, SampleStatus as SampleStatusType } from '../types'
import { ALL_SAMPLE_IDS } from '../types'

defineProps<{
  statuses: Record<SampleId, SampleStatusType> | null
}>()
</script>

<template>
  <div class="sample-status">
    <h3 class="section-title">Samples</h3>
    <div class="status-grid">
      <div
        v-for="id in ALL_SAMPLE_IDS"
        :key="id"
        class="status-item"
      >
        <span
          class="dot"
          :class="{
            loaded: statuses && statuses[id]?.loaded,
            missing: statuses && statuses[id]?.error,
            pending: !statuses,
          }"
        />
        <span class="label">{{ id }}</span>
      </div>
    </div>
    <p v-if="statuses" class="summary">
      {{ Object.values(statuses).filter((s) => s.loaded).length }} / {{ ALL_SAMPLE_IDS.length }} loaded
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

.status-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 5px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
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
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.summary {
  margin-top: 8px;
  font-size: 0.8rem;
  color: var(--text-secondary);
}
</style>
