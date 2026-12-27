const listeners = new Set()
export const toast = (text) => listeners.forEach((f) => f(text))
export const onToast = (f) => { listeners.add(f); return () => listeners.delete(f) }
