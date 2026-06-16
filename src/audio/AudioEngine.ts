import type { TrackId, Preset, PresetTrack, PatternStep } from '../types'
import { TRACK_IDS } from '../types'
import { SampleManager } from './SampleManager'

const LOOKAHEAD_MS = 25
const SCHEDULE_AHEAD_S = 0.1

export class AudioEngine {
  private context: AudioContext | null = null
  private sampleManager: SampleManager | null = null
  private masterGain: GainNode | null = null
  private trackGains = new Map<TrackId, GainNode>()

  private schedulerTimer: ReturnType<typeof setInterval> | null = null
  private nextStepTime = 0
  private _currentStep = 0
  private _isPlaying = false
  private _bpm = 100
  private _stepsPerBeat = 4
  private _totalSteps = 16
  private _tracks = new Map<TrackId, PresetTrack>()

  onStepChange: ((step: number) => void) | null = null

  async init(): Promise<void> {
    if (this.context) return

    this.context = new AudioContext()
    if (this.context.state === 'suspended') {
      await this.context.resume()
    }

    this.masterGain = this.context.createGain()
    this.masterGain.connect(this.context.destination)

    for (const trackId of TRACK_IDS) {
      const gain = this.context.createGain()
      gain.connect(this.masterGain)
      this.trackGains.set(trackId, gain)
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

    this._tracks.clear()
    for (const trackId of TRACK_IDS) {
      this._tracks.set(trackId, preset.tracks[trackId])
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

  // gainValue 应该是已经过 volumeToGain() 转换的值 (0~1)
  setTrackGain(trackId: TrackId, gainValue: number): void {
    const gain = this.trackGains.get(trackId)
    if (gain && this.context) {
      gain.gain.setValueAtTime(gainValue, this.context.currentTime)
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
      this.scheduleStep(this._currentStep, this.nextStepTime)
      const stepToReport = this._currentStep
      this.nextStepTime += this.stepDuration()
      this._currentStep = (this._currentStep + 1) % this._totalSteps
      this.onStepChange?.(stepToReport)
    }
  }

  private scheduleStep(step: number, time: number): void {
    if (!this.context || !this.sampleManager) return

    for (const trackId of TRACK_IDS) {
      const track = this._tracks.get(trackId)
      if (!track) continue

      const stepData: PatternStep = track.pattern[step]
      if (!stepData) continue

      const trackGain = this.trackGains.get(trackId)
      if (!trackGain) continue

      for (const articulationKey of stepData) {
        const articulation = track.articulations[articulationKey]
        if (!articulation) continue

        const buffer = this.sampleManager.getBuffer(articulation.sample)
        if (!buffer) continue

        // per-note gain node for articulation 相对音量
        const noteGain = this.context.createGain()
        noteGain.gain.setValueAtTime(articulation.gain, time)
        noteGain.connect(trackGain)

        const source = this.context.createBufferSource()
        source.buffer = buffer
        source.connect(noteGain)
        source.start(time)
      }
    }
  }

  private stepDuration(): number {
    return 60 / this._bpm / this._stepsPerBeat
  }
}
