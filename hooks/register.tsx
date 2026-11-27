import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs, ThemeMessageRule } from 'claude-code'

import type { Fill } from '../types'
import { makeColors } from './make-colors.js'
import { MESSAGE_COLORS, PALETTE } from './palette.js'
import { snowScene } from './scene.js'

// How full the context window is, 0 to 100; null before the first reply.
const fill = atom({ plugin: 'nelson-snow', key: 'percent' } as const, null as Fill)

const { theme, problems } = makeColors(PALETTE)
theme.inputs.light = { ...theme.inputs.light, ...MESSAGE_COLORS.light }
theme.inputs.dark = { ...theme.inputs.dark, ...MESSAGE_COLORS.dark }

// Soft, rounded bubbles: the Nelson bubble-lamp feel.
const bubble: ThemeMessageRule = {
  radius: 22,
  paddingX: 18,
  paddingY: 12,
  shadow: 'none',
}

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'snowfall', glass: { blur: 14, opacity: 0.72 } },
}

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 24 },
    Heading: { fontFamily: ['serif'], fontWeight: 'medium' },
    UserMessage: { ...bubble, backgroundColor: 'bg-user-message', color: 'text-user-message' },
    AssistantMessage: { ...bubble, backgroundColor: 'bg-assistant-message', color: 'text-assistant-message' },
    ToolUse: { backgroundColor: 'surface-1', radius: 14, paddingX: 10, paddingY: 4 },
  },
}

// Gentle nudges as the snow gets deep, once each per session.
const NUDGES = [
  { at: 75, text: 'The snow is getting deep: context is 75% full.' },
  { at: 90, text: 'Nearly snowed in: context is 90% full. A /compact clears the drift.' },
]

const nudged = new Set<number>()

async function record($: EngineInterface, percent: number | undefined) {
  const value: Fill = percent ?? null
  await update($, fill, () => value)
  $.ui.status(value === null ? 'Snow: fresh' : `Snow: ${value}% of context`)
  for (const n of NUDGES) {
    if (value !== null && value >= n.at && !nudged.has(n.at)) {
      nudged.add(n.at)
      $.ui.toast(n.text)
    }
    if (value !== null && value < n.at) {
      nudged.delete(n.at)
    }
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.log(unpainted)
    }

    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // An older app that doesn't take `style`: keep the colors and the snow.
      $.ui.log(String(error))
      await $.theme.set(BASE)
    }

    const usage = await $.session.usage()
    await record($, usage.context.percent)

    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('context')) {
      await record($, e.context.percent)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'snowfall') {
      return next(e)
    }

    const percent = await read($, fill)
    const { Svg } = $.ui.resolve(e)
    const alt = `A snowy hillside; the drift shows the context window ${percent ?? 0}% full`

    return <Svg source={snowScene(percent ?? 0)} alt={alt} isInteractive />
  })
}
