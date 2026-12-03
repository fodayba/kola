// The palette follows one Freetown day: morning paper tones, afternoon sun,
// sunset, then the deep indigo of gara cloth at night.
export const colors = {
  cream: '#f7f0e4',
  sand: '#efe2cd',
  apricot: '#f3c69c',
  sunset: '#e07548',
  dusk: '#e89a72',
  plum: '#55294f',
  indigo: '#1f2a6b',
  night: '#0f1230',
  gold: '#e6b155',
  ink: '#1a1c3a',
}

export const ease = [0.22, 1, 0.36, 1]

export function blend(from, to, distance = 240) {
  if (!from || from === to) return { backgroundColor: colors[to] }
  return {
    backgroundColor: colors[to],
    backgroundImage: `linear-gradient(to bottom, ${colors[from]} 0, ${colors[to]} ${distance}px)`,
  }
}
