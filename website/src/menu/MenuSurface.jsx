// Sidebar, panel and info card in their places on the 1920 x 1080 stage, without a window around
// them: the replica puts this in its draggable MenuWindow, the website in its dock / floating host.
//
// While the menu is closed, a button in the middle of where the panel was opens it again. It lies
// inside the menu's outline (MENU_BOUNDS), so a host that shows only that outline still shows it.
import { useState } from 'react'
import { PAD_INDEX } from './keyRows.js'
import { KeyCap } from './Glyphs.jsx'
import Sidebar from './Sidebar.jsx'
import Panel from './Panel.jsx'
import PreviewCard from './PreviewCard.jsx'
import { PANEL, PANEL_CANVAS } from './theme.js'

function ComboPicker({ state, dispatch }) {
  const de = state.lang === 'de'
  const [buttons, setButtons] = useState([])
  return (
    <div className="gtm-combo" role="dialog" aria-labelledby="combo-title"
      style={{ left: PANEL_CANVAS.x, top: PANEL_CANVAS.y + PANEL.y, width: PANEL.w, height: PANEL.h }}>
      <h3 id="combo-title">{de ? 'Menütasten ändern' : 'Change menu buttons'}</h3>
      <p>{de ? 'Wähle zwei bis vier Tasten für die Vorschau.' : 'Choose two to four buttons for the preview.'}</p>
      <div>
        {Object.keys(PAD_INDEX).map(key => {
          const selected = buttons.includes(key)
          return <button type="button" key={key} aria-label={key} aria-pressed={selected}
            disabled={!selected && buttons.length === 4}
            onClick={() => setButtons(selected ? buttons.filter(k => k !== key) : [...buttons, key])}>
            <KeyCap token={key} />
          </button>
        })}
      </div>
      <footer>
        <button type="button" onClick={() => dispatch({ type: 'cancelCombo' })}>{de ? 'Abbrechen' : 'Cancel'}</button>
        <button type="button" disabled={buttons.length < 2}
          onClick={() => dispatch({ type: 'setCombo', buttons })}>{de ? 'Speichern' : 'Save'}</button>
      </footer>
    </div>
  )
}

export default function MenuSurface({ core, onReset, gripTitle, closedHint, hidePreview = false }) {
  const { state, model, dispatch } = core
  const de = state.lang === 'de'

  if (!state.open) {
    const hint = closedHint ?? (de
      ? 'Menü geschlossen — M drücken oder hier klicken'
      : 'Menu closed — press M or click here')
    return (
      <div className="absolute flex items-center justify-center" style={{
        left: PANEL_CANVAS.x - 40, top: PANEL_CANVAS.y + PANEL.y, width: PANEL.w + 40, height: PANEL.h,
      }}>
        <button
          type="button"
          className="gtm-reopen pointer-events-auto"
          onClick={() => dispatch({ type: 'toggleOpen' })}
        >
          {hint}
        </button>
      </div>
    )
  }

  return (
    <>
      <Panel
        m={model}
        dispatch={dispatch}
        lang={state.lang}
        onReset={onReset}
        gripTitle={gripTitle ?? (de
          ? 'Ziehen verschiebt das Menü · Doppelklick setzt es zurück'
          : 'Drag to move the menu, double-click to put it back')}
      />
      {state.editCombo && <ComboPicker state={state} dispatch={dispatch} />}
      <Sidebar m={model} dispatch={dispatch} />
      {!hidePreview && <PreviewCard preview={model.preview} bars={model.bars} />}
    </>
  )
}
