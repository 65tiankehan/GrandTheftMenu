// The full-screen replica: the menu alone on a 1920 x 1080 stage, scaled to the window, as it was
// before the website. Reached at /#replica. The website itself is src/site/Site.jsx.
import { useEffect } from 'react'
import Stage from './menu/Stage.jsx'
import MenuWindow from './menu/MenuWindow.jsx'
import MenuSurface from './menu/MenuSurface.jsx'
import FpsPill from './menu/FpsPill.jsx'
import { useMenuInput } from './menu/useInput.js'
import { useMenuCore } from './menu/useMenuCore.js'

export default function App() {
  const core = useMenuCore({ lang: 'de' })
  const { state, fps, fpsSettings: settings, fontsReady } = core

  useMenuInput(core.dispatch, { combo: core.state.combo, editCombo: core.state.editCombo })

  // The replica fills the window: no page scrolling, no text selection.
  useEffect(() => {
    document.documentElement.classList.add('gtm-replica')
    return () => document.documentElement.classList.remove('gtm-replica')
  }, [])

  return (
    <Stage key={fontsReady ? 'fonts' : 'loading'}>
      {state.open && (
        <MenuWindow>
          {({ reset }) => <MenuSurface core={core} onReset={reset} />}
        </MenuWindow>
      )}
      {!state.open && <MenuSurface core={core} />}
      {settings.on && (
        <FpsPill fps={fps} col={settings.col} row={settings.row} size={settings.size} style={settings.style} />
      )}
    </Stage>
  )
}
