import React, { useEffect, useState } from 'react'
import LandingPage from './components/LandingPage'
import Loader from './components/Loader'
import Success from './components/Success'
import "./App.css"

const App = () => {
  const [initialLoad, setInitialLoad] = useState(true)
  const [showSuccessLoader, setShowSuccessLoader] = useState(false)
  const [accepted, setAccepted] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setInitialLoad(false)
    }, 2500)
  }, [])

  useEffect(() => {
    if (showSuccessLoader) {
      setTimeout(() => {
        setShowSuccessLoader(false)
        setAccepted(true)
      }, 2500)
    }
  }, [showSuccessLoader])

  if (initialLoad) return <Loader />
  if (showSuccessLoader) return <Loader />
  if (accepted) return <Success />

  return <LandingPage onYes={() => setShowSuccessLoader(true)} />
}

export default App
