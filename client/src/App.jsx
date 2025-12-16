import { useState, useEffect, use } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch("http://localhost:8000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
  }, [])

  return (
    <>
      <h1>Welcome to Frontend Client</h1>
      <h2>Data: {message}</h2>
    </>
  )
}

export default App
