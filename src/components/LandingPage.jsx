import React, { useState } from 'react'
import "./styles.css"

const noTexts = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Think again 😢",
  "Last chance!",
  "You’re breaking my heart 💔"
]

const LandingPage = ({ onYes }) => {
  const [noIndex, setNoIndex] = useState(0)
  const [yesSize, setYesSize] = useState(1)

  const handleNo = () => {
    setNoIndex((prev) => Math.min(prev + 1, noTexts.length - 1))
    setYesSize((prev) => prev + 0.2)
  }

  return (
    <div className="landing">
      <h1>Will you be my Valentine? 💖</h1>

      <div className="btn-group">
        <button
          className="yes-btn"
          style={{ transform: `scale(${yesSize})` }}
          onClick={onYes}
        >
          YES 💘
        </button>

        {yesSize < 2.5 && (
          <button className="no-btn" onClick={handleNo}>
            {noTexts[noIndex]}
          </button>
        )}
      </div>
    </div>
  )
}

export default LandingPage
