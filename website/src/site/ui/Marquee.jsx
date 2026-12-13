// A row that scrolls by itself, endlessly; pauses under the pointer.
//   <Marquee duration={40} reverse gap={48}>{items}</Marquee>
export default function Marquee({ children, duration = 40, reverse = false, gap = 48, className = '' }) {
  const style = {
    '--marquee-duration': `${duration}s`,
    '--marquee-direction': reverse ? 'reverse' : 'normal',
    '--marquee-gap': `${gap}px`,
  }
  return (
    <div className={`marquee ${className}`} style={style}>
      <div className="marquee-track">{children}</div>
      <div className="marquee-track" aria-hidden="true">{children}</div>
    </div>
  )
}
