export type TrackId = 'pandeiro' | 'berimbau' | 'atabaque'

export const TRACK_IDS: TrackId[] = ['pandeiro', 'berimbau', 'atabaque']

export const TRACK_LABELS: Record<TrackId, string> = {
  pandeiro: 'Pandeiro',
  berimbau: 'Berimbau',
  atabaque: 'Atabaque',
}

export type SampleId =
  | 'pandeiro_bass'
  | 'pandeiro_slap'
  | 'pandeiro_shake'
  | 'berimbau_open'
  | 'berimbau_closed'
  | 'berimbau_buzz'
  | 'berimbau_caxixi'
  | 'atabaque_bass'
  | 'atabaque_open'

export const ALL_SAMPLE_IDS: SampleId[] = [
  'pandeiro_bass',
  'pandeiro_slap',
  'pandeiro_shake',
  'berimbau_open',
  'berimbau_closed',
  'berimbau_buzz',
  'berimbau_caxixi',
  'atabaque_bass',
  'atabaque_open',
]

export interface ArticulationDef {
  sample: SampleId
  gain: number
}

export type PatternStep = string[] | null

export interface PresetTrack {
  articulations: Record<string, ArticulationDef>
  pattern: PatternStep[]
}

export interface Preset {
  readonly id: string
  readonly name: string
  readonly bpm: number
  readonly steps: number
  readonly stepsPerBeat: number
  readonly tracks: Record<TrackId, PresetTrack>
}

export interface MixerTrackState {
  volume: number
  muted: boolean
  soloed: boolean
}

export interface SampleStatus {
  loaded: boolean
  error: boolean
}
