// A section of the page with the shared heading: eyebrow, big condensed title, intro.
//   <Section id="download" eyebrow="Download" title="Get the menu" intro="…" aside={<…/>}>
// `title` may be a string (words rise in one by one) or any node.
import Reveal from './Reveal.jsx'
import SplitText from './SplitText.jsx'

export function SectionHeading({ eyebrow, title, intro, align = 'left', aside, className = '' }) {
  const center = align === 'center'
  return (
    <div className={`mb-12 flex flex-col gap-8 md:mb-16 ${aside ? 'lg:flex-row lg:items-end lg:justify-between' : ''} ${className}`}>
      <div className={`flex flex-col gap-5 ${center ? 'items-center text-center' : ''}`}>
        {eyebrow && <Reveal><span className="site-eyebrow">{eyebrow}</span></Reveal>}
        {typeof title === 'string'
          ? <SplitText as="h2" text={title} className="site-title" />
          : <h2 className="site-title">{title}</h2>}
        {intro && (
          <Reveal delay={150}>
            <p className={`site-intro ${center ? 'mx-auto' : ''}`}>{intro}</p>
          </Reveal>
        )}
      </div>
      {aside && <Reveal delay={200} className="flex-none">{aside}</Reveal>}
    </div>
  )
}

export default function Section({ id, eyebrow, title, intro, align, aside, className = '', containerClassName = '', children }) {
  return (
    <section id={id} className={`site-section ${className}`}>
      <div className={`site-container ${containerClassName}`}>
        {(eyebrow || title || intro) && (
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} align={align} aside={aside} />
        )}
        {children}
      </div>
    </section>
  )
}
