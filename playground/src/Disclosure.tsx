
import { useState } from 'react'

function Disclosure() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <section>
      <h2>Disclosure Component</h2>

      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls="disclosure-content"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? 'Hide Details' : 'Show Details'}
      </button>

      <div
        id="disclosure-content"
        hidden={!isExpanded}
      >
        <p>
          This is the disclosure content.
          Click the button to show or hide this information.
        </p>
      </div>
    </section>
  )
}

export default Disclosure
