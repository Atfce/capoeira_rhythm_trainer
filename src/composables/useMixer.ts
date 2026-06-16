import { reactive, computed } from 'vue'
import type { TrackId, MixerTrackState } from '../types'
import { TRACK_IDS } from '../types'

export function useMixer() {
  const trackStates = reactive<Record<TrackId, MixerTrackState>>({
    pandeiro: { volume: 80, muted: false, soloed: false },
    berimbau: { volume: 80, muted: false, soloed: false },
    atabaque: { volume: 80, muted: false, soloed: false },
  })

  // mute 优先级高于 solo: shouldPlay = !muted && (noSolo || soloed)
  const effectiveMutes = computed<Record<TrackId, boolean>>(() => {
    const anySoloed = TRACK_IDS.some((id) => trackStates[id].soloed)
    const result = {} as Record<TrackId, boolean>
    for (const id of TRACK_IDS) {
      const { muted, soloed } = trackStates[id]
      result[id] = muted || (anySoloed && !soloed)
    }
    return result
  })

  function setVolume(trackId: TrackId, vol: number): void {
    trackStates[trackId].volume = Math.max(0, Math.min(100, vol))
  }

  function toggleMute(trackId: TrackId): void {
    trackStates[trackId].muted = !trackStates[trackId].muted
  }

  function toggleSolo(trackId: TrackId): void {
    trackStates[trackId].soloed = !trackStates[trackId].soloed
  }

  return {
    trackStates,
    effectiveMutes,
    setVolume,
    toggleMute,
    toggleSolo,
  }
}
