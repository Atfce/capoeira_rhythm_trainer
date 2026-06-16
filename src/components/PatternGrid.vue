<script setup lang="ts">
import type { TrackId, Preset, PatternStep } from '../types'
import { TRACK_IDS, TRACK_LABELS } from '../types'

const { totalSteps } = defineProps<{
  preset: Preset
  currentStep: number
  totalSteps: number
  effectiveMutes: Record<TrackId, boolean>
}>()

function stepLabel(step: PatternStep): string {
  if (!step || step.length === 0) return ''
  return step.join('+')
}
</script>

<template>
  <div class="pattern-wrapper">
    <h3 class="section-title">Pattern</h3>
    <div class="grid-scroll">
      <div class="pattern-grid">
        <template v-for="trackId in TRACK_IDS" :key="trackId">
          <div class="row-label" :class="{ dimmed: effectiveMutes[trackId] }">
            {{ TRACK_LABELS[trackId] }}
          </div>
          <div
            v-for="s in totalSteps"
            :key="s - 1"
            class="cell"
            :class="{
              active: preset.tracks[trackId].pattern[s - 1] !== null,
              'current-step': s - 1 === currentStep,
              dimmed: effectiveMutes[trackId],
            }"
          >
            <span class="cell-text">{{ stepLabel(preset.tracks[trackId].pattern[s - 1]) }}</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pattern-wrapper {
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

.grid-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.pattern-grid {
  display: grid;
  grid-template-columns: 72px repeat(v-bind(totalSteps), var(--cell-size));
  gap: 3px;
  min-width: fit-content;
}

.row-label {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-secondary);
  transition: opacity 0.15s;
}

.cell {
  width: var(--cell-size);
  height: var(--cell-size);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  background: var(--bg-card);
  transition: background 0.08s, box-shadow 0.08s, opacity 0.15s;
}

.cell-text {
  font-size: 0.55rem;
  font-weight: 700;
  color: var(--text-secondary);
  line-height: 1.2;
  text-align: center;
  word-break: break-all;
}

.cell.active .cell-text {
  color: #fff;
}

.cell.active {
  background: var(--accent);
}

.cell.current-step {
  box-shadow: inset 0 0 0 2px var(--warning);
}

.cell.active.current-step {
  background: var(--accent);
  box-shadow: inset 0 0 0 2px var(--warning), 0 0 8px var(--accent-glow);
}

.dimmed {
  opacity: 0.3;
}

@media (max-width: 600px) {
  .pattern-grid {
    --cell-size: 32px;
  }

  .cell-text {
    font-size: 0.45rem;
  }

  .row-label {
    font-size: 0.7rem;
    width: 56px;
  }
}
</style>
