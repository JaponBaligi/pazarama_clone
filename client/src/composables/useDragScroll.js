import { onMounted, onUnmounted, watch, nextTick } from 'vue'

/**
 * Pointer drag-to-slide for horizontal overflow tracks.
 * Clicks on cards must still navigate — only a clear horizontal drag
 * commits the slide and suppresses the following click.
 */
export function useDragScroll(scrollerRef, { onScroll } = {}) {
  /** Ignore jitter until the pointer clearly intends to slide. */
  const ARM_PX = 14
  /** Only treat as a drag (block click) after this much horizontal travel. */
  const COMMIT_PX = 18
  let armed = false
  let committed = false
  let startX = 0
  let startY = 0
  let startScroll = 0
  let pointerId = null
  let axis = null // null | 'x' | 'y'

  function el() {
    return scrollerRef.value
  }

  function isIgnoredTarget(target) {
    return !!target?.closest?.(
      'button, input, textarea, select, .shelf__nav, .dyn__nav, .stores__nav, .card__cart'
    )
  }

  function cleanupDocListeners() {
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerup', endDrag, true)
    document.removeEventListener('pointercancel', endDrag, true)
    document.body.style.userSelect = ''
  }

  function resetGesture() {
    armed = false
    committed = false
    axis = null
    pointerId = null
    cleanupDocListeners()
    const track = el()
    track?.classList.remove('is-dragging')
  }

  function onPointerDown(e) {
    if (e.button != null && e.button !== 0) return
    if (isIgnoredTarget(e.target)) return
    const track = el()
    if (!track || !track.contains(e.target)) return

    armed = true
    committed = false
    axis = null
    startX = e.clientX
    startY = e.clientY
    startScroll = track.scrollLeft
    pointerId = e.pointerId

    const img = e.target?.closest?.('img')
    if (img) img.draggable = false
    const anchor = e.target?.closest?.('a')
    if (anchor) anchor.draggable = false

    document.addEventListener('pointermove', onPointerMove, { passive: false })
    document.addEventListener('pointerup', endDrag, true)
    document.addEventListener('pointercancel', endDrag, true)
  }

  function onPointerMove(e) {
    if (!armed) return
    if (pointerId != null && e.pointerId !== pointerId) return
    const track = el()
    if (!track) return

    const dx = e.clientX - startX
    const dy = e.clientY - startY
    const absX = Math.abs(dx)
    const absY = Math.abs(dy)

    if (!axis) {
      if (absX < ARM_PX && absY < ARM_PX) return

      // Prefer vertical page scroll when gesture is clearly vertical
      if (absY > absX) {
        axis = 'y'
        resetGesture()
        return
      }

      axis = 'x'
      try {
        track.setPointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
    }

    if (axis !== 'x') return

    if (!committed && absX >= COMMIT_PX) {
      committed = true
      track.classList.add('is-dragging')
      document.body.style.userSelect = 'none'
    }

    if (!committed) return

    track.scrollLeft = startScroll - dx
    e.preventDefault()
  }

  function endDrag(e) {
    if (!armed) {
      cleanupDocListeners()
      return
    }
    if (e && pointerId != null && e.pointerId !== pointerId) return

    const track = el()
    const scrollDelta = track ? Math.abs(track.scrollLeft - startScroll) : 0
    const blockClick = committed && scrollDelta >= 8

    if (track && pointerId != null) {
      try {
        if (track.hasPointerCapture?.(pointerId)) track.releasePointerCapture(pointerId)
      } catch {
        /* ignore */
      }
    }

    track?.classList.remove('is-dragging')

    if (blockClick && track) {
      track.dataset.pzDragMoved = '1'
      // Survive the synthetic click that follows pointerup
      window.setTimeout(() => {
        delete track.dataset.pzDragMoved
      }, 50)
    }

    armed = false
    committed = false
    axis = null
    pointerId = null
    cleanupDocListeners()
  }

  function onClickCapture(e) {
    const track = el()
    if (!track?.dataset?.pzDragMoved) return
    e.preventDefault()
    e.stopPropagation()
  }

  function onDragStart(e) {
    if (el()?.contains(e.target)) e.preventDefault()
  }

  function onScrollEv() {
    onScroll?.()
  }

  function bind(track) {
    if (!track || track.__pzDragBound) return
    track.__pzDragBound = true
    track.addEventListener('pointerdown', onPointerDown, true)
    track.addEventListener('click', onClickCapture, true)
    track.addEventListener('dragstart', onDragStart, true)
    track.addEventListener('scroll', onScrollEv, { passive: true })
  }

  function unbind(track) {
    if (!track || !track.__pzDragBound) return
    track.__pzDragBound = false
    track.removeEventListener('pointerdown', onPointerDown, true)
    track.removeEventListener('click', onClickCapture, true)
    track.removeEventListener('dragstart', onDragStart, true)
    track.removeEventListener('scroll', onScrollEv)
    track.classList.remove('is-dragging')
    delete track.dataset.pzDragMoved
    resetGesture()
  }

  onMounted(async () => {
    await nextTick()
    bind(el())
    onScroll?.()
  })

  onUnmounted(() => {
    unbind(el())
  })

  watch(scrollerRef, async (n, o) => {
    unbind(o)
    await nextTick()
    bind(n)
    onScroll?.()
  })
}
