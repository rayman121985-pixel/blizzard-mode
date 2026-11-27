import type { makeColors } from './make-colors.js'

export const PALETTE: Parameters<typeof makeColors>[0]
export const MESSAGE_COLORS: {
  light: Record<string, `#${string}`>
  dark: Record<string, `#${string}`>
}
