import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./styles/App.css"

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>fashion-tailor-app</h1>
          <p>Your tailoring management application is ready!</p>
        </header>
        <Routes>
          <Route path="/" element={<div>Home Page - Start building your app!</div>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
