import { useRef } from 'react'
import { HERO } from '../content.js'
import Icon3D from '../three/Icon3D.jsx'
import useHeroTilt from '../motion/useHeroTilt.js'
import { EnquiryButtons, Lines, Photo } from './ui.jsx'

// Panel outlines measured from the design, in the photo's 1872 x 1056 space.
const SHAPES = {
  back: 'M262 24H620L420 1038V840H32L142 122Q160 24 262 24ZM1850 560V948Q1850 1038 1760 1038H1560V840Z',
  p0: 'M392 26H791L501 1036H118Q-8 1036 22 912L204 246Q256 26 392 26Z',
  p1: 'M815 26H1318L1029 1036H526Z',
  p2: 'M1343 26H1742Q1848 26 1848 132V652L1762 942Q1732 1036 1642 1036H1054Z',
}

export default function Hero() {
  const stage = useRef(null)
  useHeroTilt(stage)

  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1><Lines of={HERO.title} /></h1>
        <p className="pill"><span>{HERO.highlight}</span></p>
        <p className="lead">{HERO.text}</p>
        <EnquiryButtons />
      </div>

      <div className="stage" ref={stage}>
        <svg width="0" height="0" aria-hidden="true" className="defs">
          <defs>
            {Object.entries(SHAPES).map(([id, d]) => (
              <clipPath key={id} id={`hero-${id}`} clipPathUnits="objectBoundingBox">
                <path d={d} transform="scale(.000534188 .00094697)" />
              </clipPath>
            ))}
          </defs>
        </svg>
        <div className="stage-3d">
          <div className="hero-back" />
          {HERO.panels.map(({ icon, label }, i) => (
            <div className={`panel panel-${i}`} key={icon} data-icon-group>
              <div className="panel-photo">
                <Photo name="hero" sizes="(max-width: 800px) 100vw, 900px" />
              </div>
              <div className="panel-label">
                <Icon3D name={icon} />
                <span><Lines of={label} /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
