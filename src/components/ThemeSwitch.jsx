import { setTheme, useTheme } from '../theme.js'

export default function ThemeSwitch() {
  const theme = useTheme()
  const next = theme === 'pink' ? 'yellow' : 'pink'
  return (
    <button type="button" className="theme-switch" aria-label={`Change colours to ${next}`} title={`Change colours to ${next}`} onClick={() => setTheme(next)}>
      <i className="dot dot-pink" /><i className="dot dot-yellow" /><i className="ring" />
    </button>
  )
}
