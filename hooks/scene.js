// The snow scene: a quiet winter hillside in rounded mid-century shapes.
// The drift at the foot rises with the context window, burying the trees.

const W = 1600
const H = 1000

// A small seeded random, so the flakes sit in the same places every draw.
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function flakeLayer(seed, count, rMin, rMax, cls) {
  const rand = seeded(seed)
  let dots = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(rand() * W)
    const y = Math.round(rand() * H)
    const r = (rMin + rand() * (rMax - rMin)).toFixed(1)
    dots += `<circle cx="${x}" cy="${y}" r="${r}"/>`
  }
  // Two copies, one a screen above the other, so the fall loops with no seam.
  return `<g class="${cls}"><g class="flakes">${dots}</g><g class="flakes" transform="translate(0 -${H})">${dots}</g></g>`
}

// A rounded mid-century tree: a stack of soft ovals on a little trunk.
function tree(x, base, s, tone) {
  const t = `tree ${tone}`
  return (
    `<g transform="translate(${x} ${base}) scale(${s})">` +
    `<rect class="trunk" x="-7" y="-26" width="14" height="30" rx="7"/>` +
    `<ellipse class="${t}" cx="0" cy="-60" rx="62" ry="44"/>` +
    `<ellipse class="${t}" cx="0" cy="-112" rx="46" ry="36"/>` +
    `<ellipse class="${t}" cx="0" cy="-154" rx="30" ry="28"/>` +
    `<circle class="bauble red" cx="-30" cy="-58" r="7"/>` +
    `<circle class="bauble gold" cx="26" cy="-74" r="6"/>` +
    `<circle class="bauble red" cx="14" cy="-118" r="6"/>` +
    `<circle class="bauble gold" cx="-18" cy="-140" r="5"/>` +
    `<circle class="star" cx="0" cy="-188" r="9"/>` +
    `</g>`
  )
}

// The drift: a soft rounded top, its height a share of the screen.
function drift(percent) {
  const p = Math.max(0, Math.min(100, percent ?? 0))
  // A thin dusting at 0%, about 85% of the screen at 100%.
  const top = H - (26 + (p / 100) * 820)
  const a = top - 14
  const b = top + 10
  return (
    `<path class="drift" d="M0 ${b} ` +
    `C 200 ${a} 400 ${a} 560 ${top} ` +
    `S 900 ${b} 1080 ${top} ` +
    `S 1420 ${a} ${W} ${top + 4} ` +
    `L ${W} ${H} L 0 ${H} Z"/>` +
    `<path class="drift-shine" d="M0 ${b + 6} C 200 ${a + 6} 400 ${a + 6} 560 ${top + 6} S 900 ${b + 6} 1080 ${top + 6} S 1420 ${a + 6} ${W} ${top + 10}"/>`
  )
}

export function snowScene(percent) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">` +
    `<style>` +
    `.sky{fill:#e9e4da}.hill-far{fill:#dcd8cd}.hill-near{fill:#d3d3c6}` +
    `.trunk{fill:#8a6a4f}.tree.a{fill:#6f8f7c}.tree.b{fill:#86a08c}` +
    `.bauble.red{fill:#b8645c}.bauble.gold{fill:#cfa64f}.star{fill:#d8b25a}` +
    `.moon{fill:#f6f1e6}` +
    `.drift{fill:#fbf9f4}.drift-shine{fill:none;stroke:#e6ebe8;stroke-width:5;stroke-linecap:round}` +
    `.near circle{fill:#ffffff;opacity:.75}.mid circle{fill:#ffffff;opacity:.6}.far circle{fill:#ffffff;opacity:.45}` +
    `@media (prefers-color-scheme: dark){` +
    `.sky{fill:#151d1f}.hill-far{fill:#1b2528}.hill-near{fill:#202c2e}` +
    `.trunk{fill:#4a3a2e}.tree.a{fill:#2f4a3f}.tree.b{fill:#3a5649}` +
    `.bauble.red{fill:#8e4a45}.bauble.gold{fill:#a3843f}.star{fill:#b8994f}` +
    `.moon{fill:#d9d6cb}` +
    `.drift{fill:#c9d1d1}.drift-shine{stroke:#dfe5e4}` +
    `.near circle{fill:#e8eeee;opacity:.55}.mid circle{fill:#e8eeee;opacity:.4}.far circle{fill:#e8eeee;opacity:.28}` +
    `}` +
    `.near{animation:fall 26s linear infinite}` +
    `.mid{animation:fall 38s linear infinite}` +
    `.far{animation:fall 54s linear infinite}` +
    `.near .flakes,.mid .flakes{animation:sway 9s ease-in-out infinite alternate}` +
    `@keyframes fall{from{transform:translateY(0)}to{transform:translateY(${H}px)}}` +
    `@keyframes sway{from{transform:translateX(-10px)}to{transform:translateX(10px)}}` +
    `</style>` +
    `<rect class="sky" x="0" y="0" width="${W}" height="${H}"/>` +
    `<circle class="moon" cx="1380" cy="150" r="46"/>` +
    `<path class="hill-far" d="M0 760 C 300 660 560 700 820 740 S 1300 660 1600 720 L 1600 1000 L 0 1000 Z"/>` +
    `<path class="hill-near" d="M0 860 C 260 800 520 820 760 860 S 1260 800 1600 850 L 1600 1000 L 0 1000 Z"/>` +
    tree(120, 900, 1.15, 'a') +
    tree(250, 930, 0.8, 'b') +
    tree(1470, 905, 1.2, 'a') +
    tree(1330, 935, 0.85, 'b') +
    flakeLayer(7, 46, 1.2, 2.2, 'far') +
    flakeLayer(19, 34, 2, 3.4, 'mid') +
    drift(percent) +
    flakeLayer(41, 22, 3, 5, 'near') +
    `</svg>`
  )
}
