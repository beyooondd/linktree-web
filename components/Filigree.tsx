'use client'

import { useEffect, useRef } from 'react'

const G = '#c9922a'
const W = 370

function leftVine(h: number) {
  let d = `M 18 50 `
  for (let y = 50; y < h - 40; y += 120) {
    d += `C 14 ${y + 30}, 22 ${y + 60}, 18 ${y + 80} C 14 ${y + 100}, 22 ${y + 110}, 18 ${y + 120} `
  }
  return d
}

function rightVine(h: number) {
  const x = W - 18
  let d = `M ${x} 50 `
  for (let y = 50; y < h - 40; y += 120) {
    d += `C ${W - 14} ${y + 30}, ${W - 22} ${y + 60}, ${x} ${y + 80} C ${W - 14} ${y + 100}, ${W - 22} ${y + 110}, ${x} ${y + 120} `
  }
  return d
}

function decos(h: number, side: 'left' | 'right') {
  const cx = side === 'left' ? 18 : W - 18
  const f = side === 'right' ? -1 : 1
  let s = ''
  const ys: number[] = []
  for (let y = 90; y < h - 60; y += 110) ys.push(y)

  ys.forEach((y, i) => {
    const t = i % 5
    if (t === 0) {
      const ox = cx + f * 2
      s += `<path d="M ${ox} ${y} C ${ox - f*14} ${y-8},${ox - f*18} ${y-18},${ox - f*10} ${y-26} C ${ox - f*2} ${y-34},${ox + f*8} ${y-28},${ox + f*6} ${y-18} C ${ox + f*4} ${y-8},${ox - f*4} ${y-4},${ox - f*2} ${y-10}" fill="none" stroke="${G}" stroke-width="0.9" opacity="0.52"/><circle cx="${ox - f*10}" cy="${y-26}" r="1.5" fill="${G}" opacity="0.38"/>`
    } else if (t === 1) {
      s += `<path d="M ${cx} ${y} C ${cx - f*14} ${y-12},${cx - f*16} ${y-24},${cx - f*8} ${y-28} C ${cx} ${y-32},${cx + f*4} ${y-22},${cx} ${y}" fill="none" stroke="${G}" stroke-width="0.75" opacity="0.48"/><path d="M ${cx} ${y} C ${cx - f*14} ${y+10},${cx - f*16} ${y+22},${cx - f*8} ${y+26} C ${cx} ${y+30},${cx + f*4} ${y+20},${cx} ${y}" fill="none" stroke="${G}" stroke-width="0.75" opacity="0.42"/><line x1="${cx - f*4}" y1="${y-14}" x2="${cx}" y2="${y}" stroke="${G}" stroke-width="0.4" opacity="0.28"/>`
    } else if (t === 2) {
      const fx = cx - f * 12
      s += `<circle cx="${fx}" cy="${y}" r="5.5" fill="none" stroke="${G}" stroke-width="0.75" opacity="0.4"/><circle cx="${fx}" cy="${y}" r="2" fill="${G}" opacity="0.22"/><path d="M ${fx} ${y-5.5} Q ${fx - f*2} ${y-9} ${fx} ${y-12} Q ${fx + f*2} ${y-9} ${fx} ${y-5.5}" fill="none" stroke="${G}" stroke-width="0.65" opacity="0.38"/><path d="M ${fx} ${y+5.5} Q ${fx - f*2} ${y+9} ${fx} ${y+12} Q ${fx + f*2} ${y+9} ${fx} ${y+5.5}" fill="none" stroke="${G}" stroke-width="0.65" opacity="0.38"/><path d="M ${fx + f*5.5} ${y} Q ${fx + f*9} ${y-2} ${fx + f*12} ${y} Q ${fx + f*9} ${y+2} ${fx + f*5.5} ${y}" fill="none" stroke="${G}" stroke-width="0.65" opacity="0.38"/><path d="M ${fx - f*5.5} ${y} Q ${fx - f*9} ${y-2} ${fx - f*12} ${y} Q ${fx - f*9} ${y+2} ${fx - f*5.5} ${y}" fill="none" stroke="${G}" stroke-width="0.65" opacity="0.38"/>`
    } else if (t === 3) {
      const dx = cx - f * 13
      s += `<path d="M ${dx} ${y-11} L ${dx + f*6} ${y} L ${dx} ${y+11} L ${dx - f*6} ${y} Z" fill="none" stroke="${G}" stroke-width="0.75" opacity="0.42"/><path d="M ${dx} ${y-6} L ${dx + f*3} ${y} L ${dx} ${y+6} L ${dx - f*3} ${y} Z" fill="none" stroke="${G}" stroke-width="0.4" opacity="0.26"/><circle cx="${dx}" cy="${y}" r="1.2" fill="${G}" opacity="0.28"/>`
    } else {
      const sx = cx - f * 12
      s += `<line x1="${sx}" y1="${y-9}" x2="${sx}" y2="${y+9}" stroke="${G}" stroke-width="0.6" opacity="0.38"/><line x1="${sx-9}" y1="${y}" x2="${sx+9}" y2="${y}" stroke="${G}" stroke-width="0.6" opacity="0.38"/><line x1="${sx-6}" y1="${y-6}" x2="${sx+6}" y2="${y+6}" stroke="${G}" stroke-width="0.4" opacity="0.28"/><line x1="${sx+6}" y1="${y-6}" x2="${sx-6}" y2="${y+6}" stroke="${G}" stroke-width="0.4" opacity="0.28"/><circle cx="${sx}" cy="${y}" r="2.5" fill="none" stroke="${G}" stroke-width="0.5" opacity="0.32"/>`
    }
  })
  return s
}

function corners(h: number) {
  return `<g opacity="0.58"><path d="M 14 50 C 14 30,30 14,50 14" fill="none" stroke="${G}" stroke-width="1.3"/><path d="M 50 14 C 42 14,38 20,40 25 C 42 30,50 28,48 22" fill="none" stroke="${G}" stroke-width="0.8"/><path d="M 14 50 C 14 42,20 38,25 40 C 30 42,28 50,22 48" fill="none" stroke="${G}" stroke-width="0.8"/><path d="M 24 24 C 20 28,18 34,22 36 C 26 38,30 34,28 30 C 26 26,22 26,22 30" fill="none" stroke="${G}" stroke-width="0.55" opacity="0.5"/><circle cx="22" cy="30" r="1" fill="${G}" opacity="0.4"/><line x1="32" y1="28" x2="32" y2="36" stroke="${G}" stroke-width="0.5" opacity="0.45"/><line x1="28" y1="32" x2="36" y2="32" stroke="${G}" stroke-width="0.5" opacity="0.45"/><circle cx="32" cy="32" r="1.2" fill="${G}" opacity="0.35"/></g><g opacity="0.58"><path d="M ${W-14} 50 C ${W-14} 30,${W-30} 14,${W-50} 14" fill="none" stroke="${G}" stroke-width="1.3"/><path d="M ${W-50} 14 C ${W-42} 14,${W-38} 20,${W-40} 25 C ${W-42} 30,${W-50} 28,${W-48} 22" fill="none" stroke="${G}" stroke-width="0.8"/><path d="M ${W-14} 50 C ${W-14} 42,${W-20} 38,${W-25} 40 C ${W-30} 42,${W-28} 50,${W-22} 48" fill="none" stroke="${G}" stroke-width="0.8"/><circle cx="${W-32}" cy="32" r="1.2" fill="${G}" opacity="0.35"/></g><g opacity="0.52"><path d="M 14 ${h-50} C 14 ${h-30},30 ${h-14},50 ${h-14}" fill="none" stroke="${G}" stroke-width="1.1"/><path d="M 50 ${h-14} C 42 ${h-14},38 ${h-20},40 ${h-25} C 42 ${h-30},50 ${h-28},48 ${h-22}" fill="none" stroke="${G}" stroke-width="0.75"/><path d="M 14 ${h-50} C 14 ${h-42},20 ${h-38},25 ${h-40} C 30 ${h-42},28 ${h-50},22 ${h-48}" fill="none" stroke="${G}" stroke-width="0.75"/></g><g opacity="0.52"><path d="M ${W-14} ${h-50} C ${W-14} ${h-30},${W-30} ${h-14},${W-50} ${h-14}" fill="none" stroke="${G}" stroke-width="1.1"/><path d="M ${W-50} ${h-14} C ${W-42} ${h-14},${W-38} ${h-20},${W-40} ${h-25} C ${W-42} ${h-30},${W-50} ${h-28},${W-48} ${h-22}" fill="none" stroke="${G}" stroke-width="0.75"/><path d="M ${W-14} ${h-50} C ${W-14} ${h-42},${W-20} ${h-38},${W-25} ${h-40} C ${W-30} ${h-42},${W-28} ${h-50},${W-22} ${h-48}" fill="none" stroke="${G}" stroke-width="0.75"/></g><g transform="translate(${W/2},16)" opacity="0.42"><line x1="-45" y1="0" x2="-10" y2="0" stroke="${G}" stroke-width="0.55"/><line x1="10" y1="0" x2="45" y2="0" stroke="${G}" stroke-width="0.55"/><path d="M -10 0 C -5 -5,5 -5,10 0" fill="none" stroke="${G}" stroke-width="0.65"/><circle cx="0" cy="0" r="2.5" fill="none" stroke="${G}" stroke-width="0.7"/><circle cx="0" cy="0" r="0.8" fill="${G}"/><line x1="-25" y1="-4" x2="-25" y2="4" stroke="${G}" stroke-width="0.4"/><line x1="25" y1="-4" x2="25" y2="4" stroke="${G}" stroke-width="0.4"/></g><g transform="translate(${W/2},${h-16})" opacity="0.38"><line x1="-45" y1="0" x2="-10" y2="0" stroke="${G}" stroke-width="0.55"/><line x1="10" y1="0" x2="45" y2="0" stroke="${G}" stroke-width="0.55"/><path d="M -10 0 C -5 5,5 5,10 0" fill="none" stroke="${G}" stroke-width="0.65"/><circle cx="0" cy="0" r="2.5" fill="none" stroke="${G}" stroke-width="0.7"/><circle cx="0" cy="0" r="0.8" fill="${G}"/></g>`
}

export default function Filigree() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const build = () => {
      const el = ref.current
      if (!el?.parentElement) return
      const H = el.parentElement.scrollHeight
      el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="position:absolute;top:0;left:0;width:100%;height:${H}px;" preserveAspectRatio="none"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${G}" stop-opacity="0.65"/><stop offset="15%" stop-color="${G}" stop-opacity="0.38"/><stop offset="85%" stop-color="${G}" stop-opacity="0.38"/><stop offset="100%" stop-color="${G}" stop-opacity="0.6"/></linearGradient></defs><path d="${leftVine(H)}" stroke="url(#vg)" stroke-width="1" fill="none"/><path d="${rightVine(H)}" stroke="url(#vg)" stroke-width="1" fill="none"/>${decos(H, 'left')}${decos(H, 'right')}${corners(H)}</svg>`
    }

    build()
    const t = setTimeout(build, 400)
    window.addEventListener('resize', build)
    return () => { clearTimeout(t); window.removeEventListener('resize', build) }
  }, [])

  return <div ref={ref} className="filigree-overlay" suppressHydrationWarning />
}
