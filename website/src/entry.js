import { checkBrowser } from './browserCheck.js'

// Load React, menu data and live release feeds only after the gate opens.
checkBrowser().then(allowed => {
  if (allowed) return import('./main.jsx')
})
