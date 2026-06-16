import type { SampleId, SampleStatus } from '../types'
import { ALL_SAMPLE_IDS } from '../types'

function sampleIdToPath(id: SampleId): string {
  return `/audio/${id}.wav`
}

export class SampleManager {
  private context: AudioContext
  private buffers = new Map<SampleId, AudioBuffer | null>()
  private statuses = new Map<SampleId, SampleStatus>()

  constructor(context: AudioContext) {
    this.context = context
    for (const id of ALL_SAMPLE_IDS) {
      this.buffers.set(id, null)
      this.statuses.set(id, { loaded: false, error: false })
    }
  }

  async loadAll(): Promise<void> {
    const results = await Promise.allSettled(
      ALL_SAMPLE_IDS.map(async (id) => {
        const response = await fetch(sampleIdToPath(id))
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const arrayBuffer = await response.arrayBuffer()
        const audioBuffer = await this.context.decodeAudioData(arrayBuffer)
        this.buffers.set(id, audioBuffer)
        this.statuses.set(id, { loaded: true, error: false })
      })
    )

    for (let i = 0; i < results.length; i++) {
      if (results[i].status === 'rejected') {
        const id = ALL_SAMPLE_IDS[i]
        console.warn(
          `[SampleManager] Failed to load "${id}" from ${sampleIdToPath(id)}:`,
          (results[i] as PromiseRejectedResult).reason
        )
        this.buffers.set(id, null)
        this.statuses.set(id, { loaded: false, error: true })
      }
    }
  }

  getBuffer(id: SampleId): AudioBuffer | null {
    return this.buffers.get(id) ?? null
  }

  getStatuses(): Record<SampleId, SampleStatus> {
    const result = {} as Record<SampleId, SampleStatus>
    for (const id of ALL_SAMPLE_IDS) {
      result[id] = this.statuses.get(id) ?? { loaded: false, error: false }
    }
    return result
  }
}
