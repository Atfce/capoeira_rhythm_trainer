import type { SoundLayer, SampleStatus } from '../types'
import { SOUND_LAYERS } from '../types'

const SAMPLE_PATHS: Record<SoundLayer, string> = {
  bass: '/audio/pandeiro_bass.wav',
  slap: '/audio/pandeiro_slap.wav',
  jingle: '/audio/pandeiro_jingle.wav',
  shake: '/audio/pandeiro_shake.wav',
}

export class SampleManager {
  private context: AudioContext
  private buffers = new Map<SoundLayer, AudioBuffer | null>()
  private statuses = new Map<SoundLayer, SampleStatus>()

  constructor(context: AudioContext) {
    this.context = context
    for (const layer of SOUND_LAYERS) {
      this.buffers.set(layer, null)
      this.statuses.set(layer, { loaded: false, error: false })
    }
  }

  async loadAll(): Promise<void> {
    const results = await Promise.allSettled(
      SOUND_LAYERS.map(async (layer) => {
        const response = await fetch(SAMPLE_PATHS[layer])
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const arrayBuffer = await response.arrayBuffer()
        const audioBuffer = await this.context.decodeAudioData(arrayBuffer)
        this.buffers.set(layer, audioBuffer)
        this.statuses.set(layer, { loaded: true, error: false })
      })
    )

    for (let i = 0; i < results.length; i++) {
      if (results[i].status === 'rejected') {
        const layer = SOUND_LAYERS[i]
        console.warn(
          `[SampleManager] Failed to load "${layer}" from ${SAMPLE_PATHS[layer]}:`,
          (results[i] as PromiseRejectedResult).reason
        )
        this.buffers.set(layer, null)
        this.statuses.set(layer, { loaded: false, error: true })
      }
    }
  }

  getBuffer(layer: SoundLayer): AudioBuffer | null {
    return this.buffers.get(layer) ?? null
  }

  getStatuses(): Record<SoundLayer, SampleStatus> {
    const result = {} as Record<SoundLayer, SampleStatus>
    for (const layer of SOUND_LAYERS) {
      result[layer] = this.statuses.get(layer) ?? { loaded: false, error: false }
    }
    return result
  }
}
