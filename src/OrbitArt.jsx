import React, { useMemo } from 'react'

// Project a parametric tube around a knot into a lightweight SVG mesh.
function makeMesh() {
  const tau = Math.PI * 2
  const curve = t => {
    const r = 2 + 0.72 * Math.cos(3 * t)
    return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.82 * Math.sin(3 * t)]
  }
  const sub = (a, b) => a.map((v, i) => v - b[i])
  const unit = a => { const m = Math.hypot(...a); return a.map(v => v / m) }
  const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
  const project = ([x, y, z]) => {
    const y1 = y * 0.77 - z * 0.64, z1 = y * 0.64 + z * 0.77
    const x2 = x * 0.94 + z1 * 0.34, z2 = -x * 0.34 + z1 * 0.94
    const scale = 50 * (1 + z2 * 0.035)
    return [240 + x2 * scale, 215 + y1 * scale]
  }
  const point = (t, a) => {
    const c = curve(t)
    const tangent = unit(sub(curve(t + .001), curve(t - .001)))
    const normal = unit(cross(tangent, [0, 0, 1]))
    const binormal = cross(tangent, normal)
    return project(c.map((v, i) => v + .34 * (normal[i] * Math.cos(a) + binormal[i] * Math.sin(a))))
  }
  const path = pts => pts.map(([x,y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ') + ' Z'
  const lines = Array.from({ length: 20 }, (_, j) =>
    path(Array.from({ length: 181 }, (_, i) => point(tau * i / 180, tau * j / 20))))
  const rings = Array.from({ length: 110 }, (_, j) =>
    path(Array.from({ length: 19 }, (_, i) => point(tau * j / 110, tau * i / 18))))
  return { lines, rings }
}

export function OrbitArt() {
  const mesh = useMemo(makeMesh, [])
  return <div className="orbit-art" role="img" aria-label="Abstract violet and cyan three-dimensional wireframe knot">
    <svg viewBox="0 0 480 430" className="orbit-svg" aria-hidden="true">
      <defs>
        <radialGradient id="aura"><stop stopColor="#694bea" stopOpacity=".27"/><stop offset="1" stopColor="#694bea" stopOpacity="0"/></radialGradient>
        <linearGradient id="meshColor" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#c5a1ff"/><stop offset=".38" stopColor="#9b78ff"/><stop offset=".72" stopColor="#50c7ef"/><stop offset="1" stopColor="#a1a4ff"/>
        </linearGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#8d83c6" strokeOpacity=".11"/></pattern>
        <radialGradient id="fade"><stop offset=".5" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
        <mask id="gridFade"><rect width="480" height="430" fill="url(#fade)"/></mask>
        <filter id="glow"><feGaussianBlur stdDeviation="2.5"/></filter>
      </defs>
      <rect width="480" height="430" fill="url(#grid)" mask="url(#gridFade)"/>
      <circle cx="240" cy="215" r="205" fill="url(#aura)"/>
      <g fill="none" stroke="#9d90dc" strokeOpacity=".38">
        <circle cx="240" cy="215" r="188" strokeDasharray="2 7"/>
        <ellipse cx="240" cy="215" rx="205" ry="77" transform="rotate(-23 240 215)" strokeDasharray="3 6"/>
        <path d="M240 20v12m0 366v12M34 215h12m388 0h12"/>
      </g>
      <g fill="none" stroke="url(#meshColor)" strokeWidth="1.8" opacity=".55" filter="url(#glow)">
        {mesh.lines.map((d,i) => <path key={i} d={d}/>)}
      </g>
      <g fill="none" stroke="url(#meshColor)">
        {mesh.rings.map((d,i) => <path key={'r'+i} d={d} strokeWidth=".65" opacity=".56"/>)}
        {mesh.lines.map((d,i) => <path key={i} d={d} strokeWidth="1.15" opacity=".9"/>)}
      </g>
      <g fill="#bca4ff"><circle cx="76" cy="143" r="3"/><circle cx="398" cy="279" r="3"/></g>
      <g fill="#70d4e8"><circle cx="330" cy="49" r="2.5"/><circle cx="112" cy="345" r="2.5"/></g>
    </svg>
    <span className="art-caption"><span className="tiny-dot"/> GENERATIVE FORM</span>
  </div>
}

