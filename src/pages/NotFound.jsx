import { Button } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <section className="sec wrap">
      <div className="heading"><h1>This page doesn’t exist</h1><p>The link may be old or mistyped.</p></div>
      <Button to="home">Go to the home page</Button>
    </section>
  )
}
