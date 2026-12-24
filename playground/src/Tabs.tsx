
import { useState, useRef } from 'react'

const tabNames = ['Profile', 'Settings', 'Help']

function Tabs() {
  const [activeTab, setActiveTab] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex = index

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabNames.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabNames.length) % tabNames.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = tabNames.length - 1
    } else {
      return
    }

    event.preventDefault()
    setActiveTab(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section>
      <h2>Tabs Component</h2>

      <div role="tablist" aria-label="Settings tabs">
        {tabNames.map((tab, index) => (
          <button
            key={tab}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            role="tab"
            id={`tab-${index}`}
            aria-selected={activeTab === index}
            aria-controls={`panel-${index}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
      >
        {tabNames[activeTab]} Content
      </div>
    </section>
  )
}

export default Tabs
