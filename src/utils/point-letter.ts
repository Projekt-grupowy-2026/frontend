const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function pointLetter(index: number) {
  return ALPHABET[index] ?? String(index + 1)
}
