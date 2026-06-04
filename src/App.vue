<script setup lang="ts">
import { watch } from 'vue'
import { useAudioEngine } from './composables/useAudioEngine'
import { usePreset } from './composables/usePreset'
import { useMixer } from './composables/useMixer'
import TransportControls from './components/TransportControls.vue'
import StepIndicator from './components/StepIndicator.vue'
import MixerPanel from './components/MixerPanel.vue'
import PatternGrid from './components/PatternGrid.vue'
import SampleStatus from './components/SampleStatus.vue'

const {
  isPlaying,
  currentStep,
  initialized,
  sampleStatuses,
  initEngine,
  start,
  stop,
  setBpm: setEngineBpm,
  syncLayerVolume,
} = useAudioEngine()

const {
  presets,
  selectedPresetId,
  bpm,
  activePreset,
  selectPreset,
  setBpm: setPresetBpm,
} = usePreset()

const {
  layers,
  volumes,
  mutes,
  solos,
  effectiveMutes,
  setVolume,
  toggleMute,
  toggleSolo,
} = useMixer()

watch(bpm, (val) => {
  setEngineBpm(val)
})

watch(
  [volumes, effectiveMutes],
  () => {
    for (const layer of layers) {
      syncLayerVolume(layer, volumes[layer], effectiveMutes.value[layer])
    }
  },
  { deep: true }
)

function handleTogglePlay() {
  if (isPlaying.value) {
    stop()
  } else {
    if (!initialized.value) {
      initEngine().then(() => {
        for (const layer of layers) {
          syncLayerVolume(layer, volumes[layer], effectiveMutes.value[layer])
        }
        start(activePreset.value)
      })
    } else {
      start(activePreset.value)
    }
  }
}

function handleBpmChange(val: number) {
  setPresetBpm(val)
}

function handlePresetChange(id: string) {
  const wasPlaying = isPlaying.value
  if (wasPlaying) stop()
  selectPreset(id)
  if (wasPlaying) start(activePreset.value)
}

function handleVolume(layer: typeof layers[number], val: number) {
  setVolume(layer, val)
}
</script>

<template>
  <div class="app">
    <header class="header">
      <h1 class="title">Capoeira Rhythm Trainer</h1>
      <p class="subtitle">Pandeiro Practice</p>
    </header>

    <TransportControls
      :is-playing="isPlaying"
      :bpm="bpm"
      :preset-id="selectedPresetId"
      :presets="presets"
      @toggle-play="handleTogglePlay"
      @update:bpm="handleBpmChange"
      @update:preset="handlePresetChange"
    />

    <StepIndicator
      :current-step="currentStep"
      :total-steps="activePreset.steps"
    />

    <PatternGrid
      :pattern="activePreset.pattern"
      :current-step="currentStep"
      :total-steps="activePreset.steps"
      :effective-mutes="effectiveMutes"
    />

    <MixerPanel
      :layers="layers"
      :volumes="volumes"
      :mutes="mutes"
      :solos="solos"
      :effective-mutes="effectiveMutes"
      @update:volume="handleVolume"
      @toggle-mute="toggleMute"
      @toggle-solo="toggleSolo"
    />

    <SampleStatus :statuses="sampleStatuses" />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 32px;
}

.header {
  text-align: center;
  padding: 16px 0;
}

.title {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--accent);
  letter-spacing: -0.5px;
}

.subtitle {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-top: 4px;
}
</style>
