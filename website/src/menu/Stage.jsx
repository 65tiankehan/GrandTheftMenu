// The stage: the game's 1920 x 1080 overlay area, scaled to the browser window as a whole so the
// menu keeps its proportions. Text, icons and borders are vectors and stay sharp at any scale.
import { createContext, useEffect, useState } from 'react'
import { STAGE } from './theme.js'

export const StageScale = createContext(1)

export default function Stage({ children }) {
  const fit = () => Math.min(window.innerWidth / STAGE.w, window.innerHeight / STAGE.h)
  const [scale, setScale] = useState(fit)
  useEffect(() => {
    const onResize = () => setScale(fit())
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <StageScale.Provider value={scale}>
      <div className="gtm-backdrop fixed inset-0 overflow-hidden">
        <div className="absolute" style={{
          left: '50%',
          top: '50%',
          width: STAGE.w,
          height: STAGE.h,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
        }}>
          {children}
        </div>
      </div>
    </StageScale.Provider>
  )
}
