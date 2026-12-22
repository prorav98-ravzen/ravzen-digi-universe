import { readFileSync } from 'node:fs'

const page = readFileSync('src/app/(public)/page.tsx', 'utf8')
const checks = [
  ['Hero content uses a permanent vertical stack', /className="flex w-full flex-col items-center justify-center gap-5 text-center sm:gap-6"/.test(page)],
  ['Hero logo remains above the tagline at every breakpoint', !/sm:flex-row/.test(page)],
  ['Hero logo keeps its larger responsive sizing', /studio-hero-emblem[^\"]*w-28[^\"]*sm:w-36[^\"]*lg:w-40/.test(page)],
  ['Animated tagline wrapper is full-width and centered', /w-full max-w-5xl text-center/.test(page)],
  ['Animated Imagine. Create. Evolve. component remains mounted', /<TypewriterHero\s*\/>/.test(page)],
]

for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${label}`)
}

if (checks.some(([, passed]) => !passed)) process.exit(1)
