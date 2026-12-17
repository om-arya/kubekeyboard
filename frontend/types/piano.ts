const NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C#', 'D#', 'F#', 'G#', 'A#'];

export type Note = (typeof NOTES)[number];

export function isNote(value: unknown): value is Note {
  return typeof value === 'string' && NOTES.includes(value as Note);
}
