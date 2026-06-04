import { ref, computed, readonly, type Ref } from 'vue'
import { PRESETS } from '../data/presets'
import type { Preset } from '../types'

export function usePreset() {
  const presets = PRESETS
  const selectedPresetId = ref<string>(presets[0].id)
  const bpm = ref<number>(presets[0].bpm)

  const selectedPreset = computed<Preset>(
    () => presets.find((p) => p.id === selectedPresetId.value) ?? presets[0]
  )

  const activePreset = computed<Preset>(() => ({
    ...selectedPreset.value,
    bpm: bpm.value,
  }))

  function selectPreset(id: string): void {
    selectedPresetId.value = id
    bpm.value = selectedPreset.value.bpm
  }

  function setBpm(newBpm: number): void {
    bpm.value = Math.max(60, Math.min(180, newBpm))
  }

  return {
    presets,
    selectedPresetId: readonly(selectedPresetId) as Ref<string>,
    bpm,
    selectedPreset,
    activePreset,
    selectPreset,
    setBpm,
  }
}
