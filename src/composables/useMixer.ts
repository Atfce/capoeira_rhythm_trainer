import { reactive, computed } from 'vue'
import type { SoundLayer } from '../types'
import { SOUND_LAYERS } from '../types'

export function useMixer() {
  const layers = SOUND_LAYERS

  const volumes = reactive<Record<SoundLayer, number>>({
    bass: 0.8,
    slap: 0.8,
    jingle: 0.6,
    shake: 0.7,
  })

  const mutes = reactive<Record<SoundLayer, boolean>>({
    bass: false,
    slap: false,
    jingle: false,
    shake: false,
  })

  const solos = reactive<Record<SoundLayer, boolean>>({
    bass: false,
    slap: false,
    jingle: false,
    shake: false,
  })

  const effectiveMutes = computed<Record<SoundLayer, boolean>>(() => {
    const anySoloed = layers.some((l) => solos[l])
    if (!anySoloed) {
      return { ...mutes }
    }
    const result = {} as Record<SoundLayer, boolean>
    for (const l of layers) {
      result[l] = !solos[l]
    }
    return result
  })

  function setVolume(layer: SoundLayer, vol: number): void {
    volumes[layer] = Math.max(0, Math.min(1, vol))
  }

  function toggleMute(layer: SoundLayer): void {
    mutes[layer] = !mutes[layer]
  }

  function toggleSolo(layer: SoundLayer): void {
    solos[layer] = !solos[layer]
  }

  return {
    layers,
    volumes,
    mutes,
    solos,
    effectiveMutes,
    setVolume,
    toggleMute,
    toggleSolo,
  }
}
