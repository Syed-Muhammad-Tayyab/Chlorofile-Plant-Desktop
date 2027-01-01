// The app icon that grows into a monstera.
import * as T from "three"
const S = 768
function leafTexture() {
  const c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"), P = (x, y) => [S / 2 + x * S * .47, S * .95 - y * S * .9]
  g.beginPath(); const N = 160, side = s => { const o = []; for (let i = 0; i <= N; i++) { const t = i / N; let w = Math.pow(Math.sin(Math.PI * Math.pow(t, .7)), .56), y = .1 + t * .9 - .17 * Math.exp(-t * 9) * Math.sin(t * 22 + 1.1); o.push([s * w, y]) } return o }
  const L = side(-1), R = side(1).reverse(); g.moveTo(...P(0, .13)); L.forEach(p => g.lineTo(...P(...p))); R.forEach(p => g.lineTo(...P(...p))); g.closePath(); g.save(); g.clip()
  const f = g.createLinearGradient(0, S, S, 0); f.addColorStop(0, "#1d7a3b"); f.addColorStop(.55, "#2f9d48"); f.addColorStop(1, "#7cc84a"); g.fillStyle = f; g.fillRect(0, 0, S, S)
  g.strokeStyle = "#a6e07a"; g.lineCap = "round"; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const y = .2 + i * .11; g.lineWidth = 5.5 - i * .4; g.beginPath(); g.moveTo(...P(0, y)); g.quadraticCurveTo(...P(s * .5, y + .02 + i * .012), ...P(s * 1.05, y + .12 + i * .03)); g.stroke() }
  g.lineWidth = 12; g.beginPath(); g.moveTo(...P(0, .1)); g.lineTo(...P(0, .97)); g.stroke(); g.restore()
  g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const y = .27 + i * .14 + (s > 0 ? .02 : 0); g.lineWidth = 1; g.beginPath(); const a = P(s * .36, y + .05 + i * .012), b = P(s * 1.12, y + .10 + i * .045), d = P(s * 1.12, y + .172 + i * .045); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + (b[1] - a[1]) * .3, ...b); g.lineTo(...d); g.quadraticCurveTo((a[0] + d[0]) / 2, a[1] + (d[1] - a[1]) * .55, ...a); g.fill() }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const [x, y] = P(s * .2, .33 + i * .13); g.beginPath(); g.ellipse(x, y, 15, 8, s * -.5, 0, 7); g.fill() }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; return t
}
const ease = x => (x = Math.max(0, Math.min(1, x)), 1 - Math.pow(1 - x, 3)), smooth = x => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), mix = (a, b, k) => a + (b - a) * k
export function plant(canvas) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 60); cam.position.set(0, 0, 13)
  sc.add(new T.HemisphereLight(0xffffff, 0xbfe59a, 1.9)); const sun = new T.DirectionalLight(0xfff0cf, 3.2); sun.position.set(5, 9, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 8, bottom: -5 }); sun.shadow.radius = 5; sun.shadow.normalBias = .03; sc.add(sun)
  const root = new T.Group(); sc.add(root)
  // icon tile
  const rr = (w, q) => { const s = new T.Shape(), h = w / 2; s.moveTo(-h + q, -h); s.lineTo(h - q, -h); s.quadraticCurveTo(h, -h, h, -h + q); s.lineTo(h, h - q); s.quadraticCurveTo(h, h, h - q, h); s.lineTo(-h + q, h); s.quadraticCurveTo(-h, h, -h, h - q); s.lineTo(-h, -h + q); s.quadraticCurveTo(-h, -h, -h + q, -h); return s }
  const tile = new T.Group(); root.add(tile); const bx = (s, d, b, c, ro = .35) => { const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 6, curveSegments: 20 }); g.translate(0, 0, -d); const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: c, roughness: ro })); m.castShadow = m.receiveShadow = true; return m }
  const base = bx(rr(4.6, 1.15), .5, .1, 0x27a04a); tile.add(base)
  const lg = new T.Shape(); lg.moveTo(-1.35, -1.35); lg.bezierCurveTo(-1.75, .55, -.4, 1.5, 1.5, 1.5); lg.bezierCurveTo(1.5, -.5, .4, -1.7, -1.35, -1.35); const leaf = bx(lg, .16, .05, 0xffffff, .5); leaf.position.z = .3; tile.add(leaf)
  const vn = new T.Mesh(new T.CapsuleGeometry(.055, 2.3, 4, 10), new T.MeshStandardMaterial({ color: 0x27a04a })); vn.rotation.z = -Math.PI / 4; vn.position.set(-.25, -.25, .36); tile.add(vn)
  // leaves
  const tx = leafTexture(), lm = new T.MeshStandardMaterial({ map: tx, alphaTest: .3, transparent: true, depthWrite: true, side: T.DoubleSide, roughness: .42, emissive: 0x8fd64a, emissiveMap: tx, emissiveIntensity: .22 }), sm = new T.MeshStandardMaterial({ color: 0x4aa24c, roughness: .6 })
  const lgm = new T.PlaneGeometry(1, 1, 18, 18); lgm.translate(0, .45, 0); { const p = lgm.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, -y * y * .34 + Math.abs(x) * .22 + Math.sin(y * 9) * .012) } lgm.computeVertexNormals() }
  const pl = new T.Group(); root.add(pl); const LV = [], n = 15
  for (let i = 0; i < n; i++) { const a = i * 2.399 + .5, k = i / (n - 1), h = mix(1.5, 5.9, Math.pow(k, .8)), out = mix(2.5, .75, k) * (1 + .15 * Math.sin(i * 7)), e = new T.Vector3(Math.cos(a) * out, h, Math.sin(a) * out * .75), cv = new T.QuadraticBezierCurve3(new T.Vector3(Math.cos(a) * .12, -.1, Math.sin(a) * .12), new T.Vector3(e.x * .12, h * .72, e.z * .12), e)
    const tg = new T.TubeGeometry(cv, 26, .045, 6), st = new T.Mesh(tg, sm); st.castShadow = true; pl.add(st); const lf = new T.Mesh(lgm, lm); lf.castShadow = lf.receiveShadow = true; const pv = new T.Group(); pv.add(lf); pl.add(pv); LV.push({ st, lf, pv, cv, a, size: mix(2.25, 1.5, k), at: k * .8, i, cnt: tg.index.count }) }
  let w = 0, h = 0; const size = () => { w = innerWidth; h = canvas.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, 1.7)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() }; size(); addEventListener("resize", size)
  const v = new T.Vector3()
  return (fall, grow, t, m, dance) => {
    const nar = Math.min(1, cam.aspect * 1.05), f = smooth(fall); tile.rotation.set(mix(-.05 - m[1] * .22, -Math.PI / 2 + .02, f), mix(m[0] * .38, 0, f), mix(-.05, 0, f)); tile.position.set(0, mix(.35, 0, f), 0); tile.scale.setScalar(mix(.98, .86, f)); root.position.y = mix(0, -3.25, f); root.rotation.x = mix(0, .2, f); root.rotation.y = f * (m[0] * .3 + Math.sin(t * .12) * .25); root.scale.setScalar(nar * mix(1, .95, f)); leaf.scale.setScalar(1 - .999 * smooth(grow * 7)); vn.visible = grow < .1
    pl.visible = grow > .002; if (pl.visible) for (const L of LV) { const g = ease((grow - L.at) / .24); L.st.visible = L.pv.visible = g > .01; if (g <= .01) continue; L.st.geometry.setDrawRange(0, Math.floor(L.cnt * g / 36) * 36); L.cv.getPoint(g, v); L.pv.position.copy(v); const sw = Math.sin(t * 1.1 + L.i * 1.7) * .045 + dance * Math.sin(t * 9 + L.i) * .16, op = smooth((g - .35) / .65); L.pv.rotation.set(0, Math.PI / 2 - L.a, 0); L.lf.rotation.set(mix(.1, .95, op) + sw, sw * 1.4, sw); L.lf.scale.set(L.size * g * mix(.12, 1, op), L.size * g, L.size * g) }
    r.render(sc, cam)
  }
}
