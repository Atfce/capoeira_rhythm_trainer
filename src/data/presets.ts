import type { Preset } from '../types'

export const PRESETS: Preset[] = [
  {
    id: 'pandeiro-basic-01',
    name: 'Pandeiro Basic 01',
    bpm: 100,
    steps: 16,
    stepsPerBeat: 4,
    pattern: {
      bass:   [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      slap:   [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      jingle: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      shake:  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
  },
  {
    id: 'pandeiro-basic-02',
    name: 'Pandeiro Basic 02',
    bpm: 110,
    steps: 16,
    stepsPerBeat: 4,
    pattern: {
      bass:   [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0],
      slap:   [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      jingle: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      shake:  [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    },
  },
  {
    id: 'pandeiro-angola',
    name: 'Pandeiro Angola Feel',
    bpm: 75,
    steps: 16,
    stepsPerBeat: 4,
    pattern: {
      bass:   [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      slap:   [0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
      jingle: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      shake:  [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
    },
  },
]
