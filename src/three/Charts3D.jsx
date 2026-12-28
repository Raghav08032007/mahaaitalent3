import { useEffect, useRef } from 'react'

/** The laptop's charts, rebuilt in 3D so they rise out of the screen in the photo. */
export default function Charts3D() {
  const box = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    let stop
    let cancelled = false
    import('./engine.js')
      .then(({ mount }) => {
        if (!cancelled) stop = mount({ name: 'charts', canvas: canvas.current, box: box.current })
      })
      .catch(() => {})
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return <span className="charts" ref={box} aria-hidden="true"><canvas ref={canvas} /></span>
}
