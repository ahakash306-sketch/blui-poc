import { readFileSync, writeFileSync } from 'node:fs'

const source = new URL('../src/motion-tokens.json', import.meta.url)
const { standard, reduced } = JSON.parse(readFileSync(source, 'utf8'))
const header = 'Generated from motion-tokens.json by scripts/generate-motion.mjs.'
const aliases = {
  'state-easing': 'toggle-easing',
  'enter-easing': 'popover-easing',
  'exit-easing': 'popover-exit-easing',
  'dialog-enter': 'dialog-enter-duration',
  'dialog-exit': 'dialog-exit-duration'
}
function rules(mode) {
  return Object.entries(standard).map(([name, recipe]) => {
    const { duration, easing } = mode ?? recipe
    return `  --blui-${name}-duration: ${duration}ms;\n  --blui-${name}-easing: ${easing};`
  }).join('\n')
}
const compatibility = Object.entries(aliases).map(([name, target]) =>
  `  --blui-${name}: var(--blui-${target});`).join('\n')
const css = `/* ${header} */
:root {
${rules()}
${compatibility}
}
@media (prefers-reduced-motion: reduce) {
  :root {
${rules(reduced).replace(/^/gm, '  ')}
  }
}
`
const typescript = `// ${header}
export const motion = ${JSON.stringify(standard, null, 2)} as const
export const reducedMotion = ${JSON.stringify(reduced)} as const
`
for (const [file, content] of [['motion.css', css], ['motion.ts', typescript]]) {
  const target = new URL(file, source)
  if (process.argv.includes('--check')) {
    if (readFileSync(target, 'utf8') !== content) throw new Error('Regenerate ' + file)
  } else writeFileSync(target, content)
}
