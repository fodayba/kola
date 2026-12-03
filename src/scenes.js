// The sky behind the story. Each entry is pinned to a section by id; as that
// section reaches the middle of the screen the sky, sun and moon match it.
// x and y are percentages of the screen. y over 100 means below the horizon.
// The sun rises on the right, crosses the top of the page and sets on the left.
export const scenes = [
  { id: 'top', sky: '#f3d2bd', sun: { x: 76, y: 60, size: 380, color: '#ffb36e', opacity: 1 }, moon: 0 },
  { id: 'day-with-us', sky: '#f6e1cd', sun: { x: 72, y: 40, size: 300, color: '#ffc685', opacity: 1 }, moon: 0 },
  { id: 'morning', sky: '#f7ecdc', sun: { x: 64, y: 24, size: 230, color: '#ffd796', opacity: 1 }, moon: 0 },
  { id: 'magic', sky: '#f7ead0', sun: { x: 56, y: 14, size: 200, color: '#ffe2a6', opacity: 1 }, moon: 0 },
  { id: 'midday', sky: '#f9e4b4', sun: { x: 48, y: 9, size: 180, color: '#ffecb0', opacity: 1 }, moon: 0 },
  { id: 'afternoon', sky: '#f4c190', sun: { x: 34, y: 20, size: 240, color: '#ffbe62', opacity: 1 }, moon: 0 },
  { id: 'evening', sky: '#e2734a', sun: { x: 22, y: 92, size: 460, color: '#ff9445', opacity: 1 }, moon: 0 },
  { id: 'night', sky: '#2a2462', sun: { x: 22, y: 140, size: 460, color: '#ff7a3d', opacity: 0 }, moon: 1 },
  { id: 'behind', sky: '#10133a', sun: { x: 76, y: 140, size: 380, color: '#ffb36e', opacity: 0 }, moon: 1 },
  { id: 'tomorrow', sky: '#efb28d', sun: { x: 76, y: 58, size: 380, color: '#ffb36e', opacity: 1 }, moon: 0 },
]

// Where the sky settles once the story is over and the practical sections begin.
export const finale = { sky: '#f7f0e4', sun: { x: 70, y: 30, size: 260, color: '#ffd391', opacity: 1 }, moon: 0 }
