
import { useState, useRef, useEffect } from 'react'
import Tabs from './Tabs'
import Disclosure from './Disclosure'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  const openButtonRef = useRef<HTMLButtonElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus()
    } else {
      openButtonRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        return
      }

      if (event.key === 'Tab') {
        const focusableElements =
          modalRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )

        if (!focusableElements?.length) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault()
          lastElement.focus()
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <main>
      <h1>Accessible Components Playground</h1>

      <section>
        <h2>Modal Dialog</h2>

        <button
          ref={openButtonRef}
          onClick={() => setIsOpen(true)}
        >
          Open Modal
        </button>

        {isOpen && (
          <div className="modal-overlay">
            <div
              ref={modalRef}
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <h2 id="modal-title">Welcome!</h2>
              <p>This is an accessible modal dialog.</p>

              <button
                ref={closeButtonRef}
                onClick={() => setIsOpen(false)}
              >
                Close
              </button>

              <button onClick={() => setIsOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      <Tabs />
      <Disclosure />
    </main>
  )
}

export default App
