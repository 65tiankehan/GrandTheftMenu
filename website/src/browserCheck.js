import './browserCheck.css'

const server = document.querySelector('meta[name="gtm-check"]')?.content
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
const messages = {
  en: ['Checking your browser', 'This helps prevent automated requests and repeated downloads.', 'Quick check', 'Verify', 'Try again', 'Browser verified', 'Too many requests', 'Please wait before trying again.', 'Check incomplete', 'Allow cookies and reload to verify your browser.', 'Reload'],
  de: ['Browser wird geprüft', 'Damit schützen wir die Website vor automatisierten Aufrufen und wiederholten Downloads.', 'Kurze Sicherheitsfrage', 'Bestätigen', 'Versuch es noch einmal', 'Browser bestätigt', 'Zu viele Anfragen', 'Bitte warte, bevor du es erneut versuchst.', 'Prüfung nicht abgeschlossen', 'Erlaube Cookies und lade die Seite zur Prüfung neu.', 'Neu laden'],
  es: ['Comprobando tu navegador', 'Así evitamos las solicitudes automáticas y las descargas repetidas.', 'Comprobación rápida', 'Verificar', 'Inténtalo de nuevo', 'Navegador verificado', 'Demasiadas solicitudes', 'Espera antes de volver a intentarlo.', 'Verificación incompleta', 'Permite las cookies y recarga la página.', 'Recargar'],
  fr: ['Vérification du navigateur', 'Cette étape limite les requêtes automatisées et les téléchargements répétés.', 'Vérification rapide', 'Valider', 'Réessaie', 'Navigateur vérifié', 'Trop de requêtes', 'Patiente avant de réessayer.', 'Vérification incomplète', 'Autorise les cookies et recharge la page.', 'Recharger'],
  nl: ['Browser controleren', 'Zo beperken we automatische verzoeken en herhaalde downloads.', 'Snelle controle', 'Bevestigen', 'Probeer het opnieuw', 'Browser geverifieerd', 'Te veel verzoeken', 'Wacht even voordat je het opnieuw probeert.', 'Controle niet voltooid', 'Sta cookies toe en laad de pagina opnieuw.', 'Opnieuw laden'],
  pl: ['Sprawdzanie przeglądarki', 'Ograniczamy automatyczne żądania i wielokrotne pobieranie plików.', 'Szybka kontrola', 'Potwierdź', 'Spróbuj ponownie', 'Przeglądarka zweryfikowana', 'Za dużo żądań', 'Poczekaj, zanim spróbujesz ponownie.', 'Weryfikacja nieukończona', 'Zezwól na pliki cookie i odśwież stronę.', 'Odśwież'],
  ru: ['Проверяем браузер', 'Это помогает ограничить автоматические запросы и повторные загрузки.', 'Быстрая проверка', 'Проверить', 'Попробуй ещё раз', 'Браузер проверен', 'Слишком много запросов', 'Подожди перед следующей попыткой.', 'Проверка не завершена', 'Разреши файлы cookie и обнови страницу.', 'Обновить'],
  tr: ['Tarayıcın kontrol ediliyor', 'Bu kontrol otomatik istekleri ve tekrarlanan indirmeleri sınırlar.', 'Kısa kontrol', 'Doğrula', 'Tekrar dene', 'Tarayıcı doğrulandı', 'Çok fazla istek', 'Tekrar denemeden önce bekle.', 'Kontrol tamamlanamadı', 'Çerezlere izin ver ve sayfayı yenile.', 'Yenile'],
}

// Vite and static previews have no PHP. Keep the same UX across tabs without treating
// client storage as authorization for hosted files.
const key = 'gtm-check-v1'
let memory = {}
function read() {
  try { return JSON.parse(localStorage.getItem(key)) || memory } catch { return memory }
}
function write(state) {
  memory = state
  try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* private browsing */ }
}
function localCheck(file) {
  const now = Date.now()
  const s = read()
  if (s.until > now) return 'wait:' + Math.ceil((s.until - now) / 1000)
  const recent = a => Array.isArray(a) ? a.filter(t => t > now - 60000) : []
  const hits = recent(s.hits), files = recent(s.files)
  hits.push(now)
  if (file) files.push(now)
  const burst = hits.filter(t => t > now - 4000).length
  if (burst >= 10 || hits.length > 40 || files.length > 6) {
    const level = s.until > now - 86400000 ? s.level + 1 : 1
    const wait = Math.min(86400, 30 * 2 ** (level - 1))
    write({ until: now + wait * 1000, level })
    return 'wait:' + wait
  }
  write({ ...s, hits, files })
  if (file || (s.verified > now - 1800000 && burst < 5)) return 'ok'
  if (burst >= 5 || s.until > (s.verified || 0) || navigator.webdriver) {
    const digit = () => Math.floor(Math.random() * 8) + 2
    return ['preview', digit(), digit()].join(':')
  }
  return 'preview'
}

function panel() {
  let language = navigator.language.split('-')[0]
  try { language = localStorage.getItem('gtm-site-language') || language } catch { /* optional */ }
  const [checking, intro, question, verify, wrong, success, locked, wait, error, cookies, reload] =
    Object.hasOwn(messages, language) ? messages[language] : messages.en
  const dialog = document.createElement('dialog')
  dialog.className = 'browser-check'
  dialog.lang = Object.hasOwn(messages, language) ? language : 'en'
  dialog.setAttribute('aria-labelledby', 'check-title')
  dialog.innerHTML = `
    <div class="check-card">
      <header><span>GrandTheftMenu</span><small></small></header>
      <div class="check-icon" aria-hidden="true"></div>
      <div role="status"><h2 id="check-title"></h2><p></p></div>
      <form hidden><label><span></span><input required inputmode="numeric" pattern="[0-9]{1,2}" maxlength="2" autocomplete="off"></label>
        <button type="submit"></button></form>
      <time hidden></time>
      <button type="button" hidden></button>
      <div class="check-steps" aria-hidden="true"><i></i><i></i><i></i></div>
    </div>`
  const get = selector => dialog.querySelector(selector)
  const form = get('form'), input = get('input'), retry = get('[type="button"]'), timer = get('time')
  get('small').textContent = location.hostname
  get('[type="submit"]').textContent = verify
  retry.textContent = reload
  retry.onclick = () => location.reload()
  dialog.oncancel = event => event.preventDefault()
  document.body.append(dialog)
  dialog.showModal()
  function show(state, title, text = '') {
    dialog.dataset.state = state
    get('h2').textContent = title
    get('p').textContent = text
    form.hidden = state !== 'question'
    retry.hidden = state !== 'error'
    timer.hidden = state !== 'locked'
  }
  return {
    checking() { show('checking', checking, intro) },
    success() { show('success', success) },
    close() { dialog.close(); dialog.remove() },
    error() { show('error', error, cookies); retry.focus() },
    failed() { show('error', error, wrong); retry.focus() },
    ask(a, b, failed) {
      show('question', question, failed ? wrong : intro)
      get('label span').textContent = a + ' + ' + b + ' ='
      input.value = ''
      input.focus()
      return new Promise(resolve => {
        form.onsubmit = event => {
          event.preventDefault()
          form.onsubmit = null
          resolve(input.value)
        }
      })
    },
    lock(seconds) {
      show('locked', locked, wait)
      const end = Date.now() + seconds * 1000
      function tick() {
        const left = Math.ceil((end - Date.now()) / 1000)
        if (left <= 0) return location.reload()
        timer.textContent = [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60]
          .map(n => String(n).padStart(2, '0')).join(':')
        setTimeout(tick, 1000)
      }
      tick()
    },
  }
}

async function verify(nonce, answer, a, b) {
  if (!server) {
    const remaining = read().until - Date.now()
    if (remaining > 0) return { status: 429, headers: new Headers({ 'Retry-After': String(Math.ceil(remaining / 1000)) }) }
    if (a && Number(answer) !== Number(a) + Number(b)) return { status: 422 }
    write({ ...read(), verified: Date.now() })
    return { status: 204 }
  }
  return fetch(import.meta.env.BASE_URL + 'guard.php', {
    method: 'POST', headers: { 'X-GTM-Check': nonce },
    body: new URLSearchParams({ answer }), signal: AbortSignal.timeout(12000),
  })
}

export async function checkBrowser() {
  const state = server || localCheck(false)
  if (state === 'ok') return true
  const ui = panel()
  const [nonce, a, b] = state.split(':')
  if (nonce === 'wait') return ui.lock(Number(a))
  ui.checking()
  await delay(1550)
  for (let attempt = 0; attempt < 3; attempt++) {
    const answer = a ? await ui.ask(a, b, attempt > 0) : ''
    ui.checking()
    const result = await verify(nonce, answer, a, b).catch(() => null)
    if (result?.status === 429) return ui.lock(Number(result.headers.get('Retry-After')) || 30)
    if (result?.status === 422) continue
    if (result?.status !== 204) return ui.error()
    ui.success()
    await delay(500)
    ui.close()
    return true
  }
  ui.failed()
}

export function downloadBlocked(status, seconds) {
  if (document.querySelector('.browser-check')) return
  const ui = panel()
  if (status === 429) ui.lock(Number(seconds) || 30)
  else ui.error()
}

export function allowDownload() {
  if (server) return true
  const state = localCheck(true)
  if (state === 'ok') return true
  downloadBlocked(429, state.split(':')[1])
  return false
}
