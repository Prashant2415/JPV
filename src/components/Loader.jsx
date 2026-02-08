import React from 'react'
import loaderImage from "/assets/loader.jpg"
import "./styles.css"

const Loader = () => {
  return (
    <div className="loader-div">
      <img className="loader-img" src={loaderImage} alt="Loading" />
      <p>Loading love...</p>
    </div>
  )
}

export default Loader
