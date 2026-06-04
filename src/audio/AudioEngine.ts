import type { SoundLayer, Preset } from '../types'
import { SOUND_LAYERS } from '../types'
import { SampleManager } from './SampleManager'

const LOOKAHEAD_MS = 25
const SCHEDULE_AHEAD_S = 0.1

export class AudioEngine {
  private context: AudioContext | null = null
  private sampleManager: SampleManager | null = null
  private masterGain: GainNode | null = null
  private layerGains = new Map<SoundLayer, GainNode>()
  private layerVolumes = new Map<SoundLayer, number>()

  private schedulerTimer: ReturnType<typeof setInterval> | null = null
  private nextStepTime = 0
  private _currentStep = 0
  private _isPlaying = false
  private _bpm = 100
  private _stepsPerBeat = 4
  private _totalSteps = 16
  private _pattern = new Map<SoundLayer, (0 | 1)[]>()

  onStepChange: ((step: number) => void) | null = null

  async init(): Promise<void> {
    if (this.context) return

    this.context = new AudioContext()
    if (this.context.state === 'suspended') {
      await this.context.resume()
    }

    this.masterGain = this.context.createGain()
    this.masterGain.connect(this.context.destination)

    for (const layer of SOUND_LAYERS) {
      const gain = this.context.createGain()
      gain.connect(this.masterGain)
      this.layerGains.set(layer, gain)
      this.layerVolumes.set(layer, 0.8)
    }

    this.sampleManager = new SampleManager(this.context)
    await this.sampleManager.loadAll()
  }

  getSampleStatuses() {
    return this.sampleManager?.getStatuses() ?? null
  }

  start(preset: Preset): void {
    if (!this.context) return
    this.stop()

    this._bpm = preset.bpm
    this._stepsPerBeat = preset.stepsPerBeat
    this._totalSteps = preset.steps

    this._pattern.clear()
    for (const layer of SOUND_LAYERS) {
      this._pattern.set(layer, preset.pattern[layer])
    }

    this._currentStep = 0
    this.nextStepTime = this.context.currentTime
    this._isPlaying = true

    this.schedulerTimer = setInterval(() => this.scheduler(), LOOKAHEAD_MS)
  }

  stop(): void {
    if (this.schedulerTimer !== null) {
      clearInterval(this.schedulerTimer)
      this.schedulerTimer = null
    }
    this._isPlaying = false
    this._currentStep = 0
    this.onStepChange?.(-1)
  }

  getIsPlaying(): boolean {
    return this._isPlaying
  }

  getCurrentStep(): number {
    return this._currentStep
  }

  setBpm(bpm: number): void {
    this._bpm = bpm
  }

  setLayerVolume(layer: SoundLayer, volume: number): void {
    this.layerVolumes.set(layer, volume)
    const gain = this.layerGains.get(layer)
    if (gain && this.context) {
      gain.gain.setValueAtTime(volume, this.context.currentTime)
    }
  }

  setLayerMute(layer: SoundLayer, muted: boolean): void {
    const gain = this.layerGains.get(layer)
    if (gain && this.context) {
      const vol = muted ? 0 : (this.layerVolumes.get(layer) ?? 0.8)
      gain.gain.setValueAtTime(vol, this.context.currentTime)
    }
  }

  dispose(): void {
    this.stop()
    if (this.context) {
      this.context.close()
      this.context = null
    }
  }

  private scheduler(): void {
    if (!this.context || !this._isPlaying) return

    while (this.nextStepTime < this.context.currentTime + SCHEDULE_AHEAD_S) {
      this.scheduleNote(this._currentStep, this.nextStepTime)
      const stepToReport = this._currentStep
      this.nextStepTime += this.stepDuration()
      this._currentStep = (this._currentStep + 1) % this._totalSteps

      this.onStepChange?.(stepToReport)
    }
  }

  private scheduleNote(step: number, time: number): void {
    if (!this.context || !this.sampleManager) return

    for (const layer of SOUND_LAYERS) {
      const pattern = this._pattern.get(layer)
      if (!pattern || pattern[step] !== 1) continue

      const buffer = this.sampleManager.getBuffer(layer)
      if (!buffer) continue

      const source = this.context.createBufferSource()
      source.buffer = buffer
      const gain = this.layerGains.get(layer)
      if (gain) {
        source.connect(gain)
      } else {
        source.connect(this.context.destination)
      }
      source.start(time)
    }
  }

  private stepDuration(): number {
    return 60 / this._bpm / this._stepsPerBeat
  }
}
