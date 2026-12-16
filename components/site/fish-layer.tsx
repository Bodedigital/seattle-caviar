import { School } from './school'

// Spans the hero and the statement; the sticky window keeps the school on screen until the intro copy scrolls away.
export function FishLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[58]">
      <div className="intro-window sticky top-0 h-svh min-h-[560px] overflow-hidden">
        <School />
      </div>
    </div>
  )
}
