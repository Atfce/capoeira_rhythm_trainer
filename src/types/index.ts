export type SoundLayer = 'bass' | 'slap' | 'jingle' | 'shake'

export const SOUND_LAYERS: SoundLayer[] = ['bass', 'slap', 'jingle', 'shake']

export const LAYER_LABELS: Record<SoundLayer, string> = {
  bass: 'Bass',
  slap: 'Slap',
  jingle: 'Jingle',
  shake: 'Shake',
}

export type StepPattern = (0 | 1)[]

export interface LayerPattern {
  bass: StepPattern
  slap: StepPattern
  jingle: StepPattern
  shake: StepPattern
}

export interface Preset {
  readonly id: string
  readonly name: string
  readonly bpm: number
  readonly steps: number
  readonly stepsPerBeat: number
  readonly pattern: LayerPattern
}

export interface SampleStatus {
  loaded: boolean
  error: boolean
}

export interface LayerMixerState {
  name: SoundLayer
  volume: number
  muted: boolean
  soloed: boolean
  effectivelyMuted: boolean
}
