<script setup lang="ts">
import type { LayerPattern, SoundLayer } from '../types'
import { SOUND_LAYERS, LAYER_LABELS } from '../types'

const { totalSteps } = defineProps<{
  pattern: LayerPattern
  currentStep: number
  totalSteps: number
  effectiveMutes: Record<SoundLayer, boolean>
}>()
</script>

<template>
  <div class="pattern-wrapper">
    <h3 class="section-title">Pattern</h3>
    <div class="grid-scroll">
      <div class="pattern-grid">
        <template v-for="layer in SOUND_LAYERS" :key="layer">
          <div class="row-label" :class="{ dimmed: effectiveMutes[layer] }">
            {{ LAYER_LABELS[layer] }}
          </div>
          <div
            v-for="step in totalSteps"
            :key="step - 1"
            class="cell"
            :class="{
              active: pattern[layer][step - 1] === 1,
              'current-step': step - 1 === currentStep,
              dimmed: effectiveMutes[layer],
            }"
          >
            <span v-if="pattern[layer][step - 1] === 1">{{ LAYER_LABELS[layer][0] }}</span>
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
  grid-template-columns: 60px repeat(v-bind(totalSteps), var(--cell-size));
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
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-secondary);
  transition: background 0.08s, box-shadow 0.08s, opacity 0.15s;
}

.cell.active {
  background: var(--accent);
  color: #fff;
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

  .cell {
    font-size: 0.6rem;
  }

  .row-label {
    font-size: 0.7rem;
    width: 48px;
  }
}
</style>
