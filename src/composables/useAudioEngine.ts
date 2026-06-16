import { ref, readonly, type Ref } from 'vue'
import { AudioEngine } from '../audio/AudioEngine'
import { volumeToGain } from '../audio/volume'
import type { Preset, SampleStatus, SampleId, TrackId } from '../types'

let engine: AudioEngine | null = null

const isPlaying = ref(false)
const currentStep = ref(-1)
const initialized = ref(false)
const sampleStatuses = ref<Record<SampleId, SampleStatus> | null>(null)

function getEngine(): AudioEngine {
  if (!engine) {
    engine = new AudioEngine()
  }
  return engine
}

async function initEngine(): Promise<void> {
  const e = getEngine()
  await e.init()
  e.onStepChange = (step: number) => {
    currentStep.value = step
  }
  initialized.value = true
  sampleStatuses.value = e.getSampleStatuses()
}

function start(preset: Preset): void {
  getEngine().start(preset)
  isPlaying.value = true
}

function stop(): void {
  getEngine().stop()
  isPlaying.value = false
  currentStep.value = -1
}

function setBpm(bpm: number): void {
  getEngine().setBpm(bpm)
}

// volume100: 0-100 UI 值，内部转换后传给引擎
function syncTrack(trackId: TrackId, volume100: number, muted: boolean): void {
  if (!initialized.value) return
  const gain = muted ? 0 : volumeToGain(volume100)
  getEngine().setTrackGain(trackId, gain)
}

export function useAudioEngine() {
  return {
    isPlaying: readonly(isPlaying) as Ref<boolean>,
    currentStep: readonly(currentStep) as Ref<number>,
    initialized: readonly(initialized) as Ref<boolean>,
    sampleStatuses: readonly(sampleStatuses) as Ref<Record<SampleId, SampleStatus> | null>,
    initEngine,
    start,
    stop,
    setBpm,
    syncTrack,
  }
}
