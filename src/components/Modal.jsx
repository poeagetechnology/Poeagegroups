import { useEffect, useRef } from 'react'

// Controlled native dialog. The browser traps focus, handles Escape and returns focus on close.
export default function Modal({ open, onClose, label, id, className = '', style, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} id={id} aria-label={label} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }} className={`overlay ${className}`} style={style}>
      {children}
    </dialog>
  )
}
