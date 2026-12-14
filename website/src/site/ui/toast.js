// A tiny channel to the toaster, so any part of the page can raise a toast.
const listeners = new Set()

export function notify(toast) {
  listeners.forEach((show) => show(toast))
}

export function onToast(show) {
  listeners.add(show)
  return () => listeners.delete(show)
}
