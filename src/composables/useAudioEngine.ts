import { ref, readonly, type Ref } from 'vue'
import { AudioEngine } from '../audio/AudioEngine'
import type { Preset, SampleStatus, SoundLayer } from '../types'

let engine: AudioEngine | null = null

const isPlaying = ref(false)
const currentStep = ref(-1)
const initialized = ref(false)
const sampleStatuses = ref<Record<SoundLayer, SampleStatus> | null>(null)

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
  const e = getEngine()
  e.start(preset)
  isPlaying.value = true
}

function stop(): void {
  const e = getEngine()
  e.stop()
  isPlaying.value = false
  currentStep.value = -1
}

function setBpm(bpm: number): void {
  getEngine().setBpm(bpm)
}

function syncLayerVolume(layer: SoundLayer, volume: number, muted: boolean): void {
  if (!initialized.value) return
  const effectiveVol = muted ? 0 : volume
  getEngine().setLayerVolume(layer, effectiveVol)
}

export function useAudioEngine() {
  return {
    isPlaying: readonly(isPlaying) as Ref<boolean>,
    currentStep: readonly(currentStep) as Ref<number>,
    initialized: readonly(initialized) as Ref<boolean>,
    sampleStatuses: readonly(sampleStatuses) as Ref<Record<SoundLayer, SampleStatus> | null>,
    initEngine,
    start,
    stop,
    setBpm,
    syncLayerVolume,
  }
}
