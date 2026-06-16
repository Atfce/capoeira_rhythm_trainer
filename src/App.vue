<script setup lang="ts">
import { watch } from 'vue'
import { useAudioEngine } from './composables/useAudioEngine'
import { usePreset } from './composables/usePreset'
import { useMixer } from './composables/useMixer'
import { TRACK_IDS } from './types'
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
  syncTrack,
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
  trackStates,
  effectiveMutes,
  setVolume,
  toggleMute,
  toggleSolo,
} = useMixer()

watch(bpm, (val) => {
  setEngineBpm(val)
})

watch(
  [trackStates, effectiveMutes],
  () => {
    for (const trackId of TRACK_IDS) {
      syncTrack(trackId, trackStates[trackId].volume, effectiveMutes.value[trackId])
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
        for (const trackId of TRACK_IDS) {
          syncTrack(trackId, trackStates[trackId].volume, effectiveMutes.value[trackId])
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

function handleVolume(trackId: typeof TRACK_IDS[number], val: number) {
  setVolume(trackId, val)
}
</script>

<template>
  <div class="app">
    <header class="header">
      <h1 class="title">Capoeira Rhythm Trainer</h1>
      <p class="subtitle">Rhythm Practice</p>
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
      :preset="activePreset"
      :current-step="currentStep"
      :total-steps="activePreset.steps"
      :effective-mutes="effectiveMutes"
    />

    <MixerPanel
      :track-states="trackStates"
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
