/** How full the context window is, 0 to 100; null before the first reply. */
export type Fill = number | null

declare module 'claude-code' {
  interface PluginState {
    'nelson-snow': { percent: Fill }
  }
}
