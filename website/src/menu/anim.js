// How the list scrolls and how the selection bar follows: a port of the content part of DrawMenu in
// menu/render/vice_ui.cpp, in units, with the game's fixed point (1/256 of a unit) and its easing.
import { PANEL } from './theme.js'

// Vice EaseFixed256: move `cur` (in 1/256 units) towards `targetPx`, time constant `tauMs`.
export function ease(cur, targetPx, dtMs, tauMs) {
  const target = targetPx * 256
  const diff = target - cur
  if (diff >= -192 && diff <= 192) return target
  let alpha = Math.floor((dtMs * 256) / (dtMs + tauMs))
  if (alpha < 32) alpha = 32
  if (alpha > 224) alpha = 224
  let stepBy = (diff * alpha) >> 8
  if (stepBy === 0) stepBy = diff > 0 ? 256 : -256
  const next = cur + stepBy
  if ((diff > 0 && next > target) || (diff < 0 && next < target)) return target
  return next
}

export const makeAnim = () => ({ valid: false, lastMs: 0, scroll256: 0, bar256: 0, target: 0, pageKey: '' })

// ItemH: how tall a row is.
export function itemH(kind) {
  return kind === 'section' ? PANEL.secH : kind === 'keys' ? PANEL.keysH : PANEL.rowH
}

// Where the rows sit inside the list, and where the selected one is.
export function contentLayout(rows, selected) {
  const pad = PANEL.contentPadY
  let contentH = pad
  let selTop = pad
  let selBot = pad
  let selHdrTop = pad
  rows.forEach((row, i) => {
    const h = itemH(row.k)
    if (i === selected) {
      selTop = contentH
      selBot = contentH + h
      // A row right under a section heading scrolls the heading into view with it.
      selHdrTop = i > 0 && rows[i - 1].k === 'section' ? contentH - PANEL.secH : contentH
    }
    contentH += h
  })
  return { contentH: contentH + pad, selTop, selBot, selHdrTop }
}

// One step of the animation. Returns where the list stands, where the bar is, and the two fades.
export function updateAnim(anim, geo, nowMs) {
  const { viewH, contentH, selTop, selBot, selHdrTop, pageKey } = geo
  let dt = anim.lastMs && nowMs > anim.lastMs ? nowMs - anim.lastMs : 16
  if (dt < 4) dt = 4
  if (dt > 50) dt = 50
  anim.lastMs = nowMs

  const pageChanged = !anim.valid || pageKey !== anim.pageKey
  const fadeH = viewH >= 200 ? PANEL.scrollFadeH : viewH / 8
  const margin = viewH >= 200 ? PANEL.scrollFadeH : Math.max(0, (viewH - PANEL.rowH) / 2)
  const scrolls = contentH > viewH
  const maxScroll = scrolls ? contentH - viewH : 0
  const pad = PANEL.contentPadY

  let target = pageChanged ? 0 : anim.target
  if (scrolls) {
    if (selHdrTop <= pad) {
      target = 0
    } else if (selBot + pad >= contentH) {
      target = maxScroll
    } else {
      const wantTop = Math.max(0, selHdrTop - margin)
      const wantBot = Math.min(contentH, selBot + margin)
      if (wantTop < target) target = wantTop
      if (wantBot > target + viewH) target = wantBot - viewH
    }
    target = Math.max(0, Math.min(maxScroll, target))
  } else {
    target = 0
  }
  anim.target = target
  anim.pageKey = pageKey

  if (pageChanged) {
    anim.scroll256 = target * 256
    anim.bar256 = (selTop - target) * 256
  } else {
    const curScroll = (anim.scroll256 + 128) >> 8
    const away = target - curScroll
    if (away > 225 || away < -225) {  // wrapping from the last row to the first: start close by
      const pre = Math.max(0, Math.min(maxScroll, target - (away > 0 ? 100 : -100)))
      anim.scroll256 = pre * 256
    }
    anim.scroll256 = ease(anim.scroll256, target, dt, 26)
    const seen = (anim.scroll256 + 128) >> 8
    const barTarget = selTop - seen
    const barNow = (anim.bar256 + 128) >> 8
    if (barTarget - barNow > 170 || barNow - barTarget > 170) {
      anim.bar256 = (barTarget - (barTarget > barNow ? 70 : -70)) * 256
    }
    anim.bar256 = ease(anim.bar256, barTarget, dt, 20)
  }
  anim.valid = true

  const vis = Math.max(0, Math.min(maxScroll, (anim.scroll256 + 128) >> 8))
  const barTop = (anim.bar256 + 128) >> 8
  const animating = anim.scroll256 !== target * 256 || anim.bar256 !== (selTop - vis) * 256

  let fadeTop = 0
  let fadeBot = 0
  if (scrolls && vis > 0) fadeTop = vis >= fadeH ? 1 : vis / fadeH
  if (scrolls && vis < maxScroll) {
    const left = maxScroll - vis
    fadeBot = left >= fadeH ? 1 : left / fadeH
  }
  return { vis, barTop, animating, fadeTop, fadeBot, fadeH, scrolls, maxScroll }
}
