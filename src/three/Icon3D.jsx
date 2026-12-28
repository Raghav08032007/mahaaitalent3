import { useEffect, useRef } from 'react'
import { Box, CalendarDays, ChartColumnIncreasing, Globe, Handshake, Laptop, Layers, Settings, ShieldCheck, ShoppingCart, Target, Truck, UserRound, UsersRound, Zap } from 'lucide-react'

// Flat versions, shown until the 3D engine is ready or where WebGL is unavailable.
const FLAT = {
  laptop: Laptop, cube: Box, team: UsersRound, calendar: CalendarDays, layers: Layers,
  handshake: Handshake, target: Target, person: UserRound, bolt: Zap, shield: ShieldCheck,
  gear: Settings, truck: Truck, bars: ChartColumnIncreasing, cart: ShoppingCart, globe: Globe,
}

export default function Icon3D({ name }) {
  const box = useRef(null)
  const canvas = useRef(null)
  const Flat = FLAT[name]

  useEffect(() => {
    let stop
    let cancelled = false
    import('./engine.js')
      .then(({ mount }) => {
        if (!cancelled) stop = mount({ name, canvas: canvas.current, box: box.current })
      })
      .catch(() => {}) // the flat icon stays
    return () => {
      cancelled = true
      stop?.()
    }
  }, [name])

  return (
    <span className={`icon icon-${name}`} ref={box} aria-hidden="true">
      <Flat strokeWidth={1.8} />
      <canvas ref={canvas} />
    </span>
  )
}
