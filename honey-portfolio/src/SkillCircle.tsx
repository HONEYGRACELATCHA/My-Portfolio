import { useState, type CSSProperties } from 'react'
import photo from './assets/honey.webp'
import { areas, profile, skills } from './data'

const STEP = 360 / skills.length
const PETAL = 'M110 0C140 -54 244 -54 286 0C244 54 140 54 110 0Z'

/**
 * The photo fills a formal ring. The petals stay hidden until the photo is
 * hovered (or tapped, or opened with Enter), then show one skill each.
 * They close again when the mouse leaves the circle.
 */
export default function SkillCircle() {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [active, setActive] = useState<number | null>(null)

  const open = hovered || pinned
  const skill = active === null ? null : skills[active]

  return (
    <div className="circle">
      <button
        type="button"
        className={open ? 'bloom open' : 'bloom'}
        aria-expanded={open}
        aria-label={`Photo of ${profile.name}. Show skills: ${skills.map((s) => s.name).join(', ')}`}
        onPointerLeave={() => {
          setHovered(false)
          setActive(null)
        }}
        onClick={(e) => {
          // A mouse only needs to hover. Taps and the keyboard open and close it.
          const { pointerType } = e.nativeEvent as unknown as PointerEvent
          const fromKeyboard = e.detail === 0
          const onPhoto = e.target instanceof HTMLImageElement
          if (pointerType !== 'mouse' && (open || onPhoto || fromKeyboard)) setPinned(!pinned)
        }}
      >
        <svg viewBox="-300 -300 600 600" aria-hidden="true">
          <circle className="ring" r="294" />
          {skills.map((s, i) => {
            const angle = i * STEP - 90
            const onLeft = angle > 90
            return (
              <g key={s.name} transform={`rotate(${angle})`}>
                <g
                  className={`petal ${s.area}${active === i ? ' active' : ''}`}
                  style={{ '--i': i } as CSSProperties}
                  onPointerEnter={() => setActive(i)}
                >
                  <path d={PETAL} />
                  <text x="199" transform={onLeft ? 'rotate(180 199 0)' : undefined}>
                    {s.short ?? s.name}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
        <img
          src={photo} alt="" width="720" height="720"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        />
      </button>
      <p className="hint">
        {skill && open ? (
          <>
            <strong>{skill.name}</strong> {areas[skill.area]}
          </>
        ) : (
          <>
            <span className="with-mouse">Hover over my photo to see my skills</span>
            <span className="with-touch">{pinned ? 'Tap again to close' : 'Tap my photo to see my skills'}</span>
          </>
        )}
      </p>
    </div>
  )
}
