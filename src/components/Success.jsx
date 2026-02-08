import React from 'react'
import "./styles.css"
import US from "/assets/US.png"

const Success = () => {
  return (
    <div className="success">
      <div className="success-image-wrapper">
        <img src={US} alt="Our Story" />
      </div>
    </div>
  )
}

export default Success
