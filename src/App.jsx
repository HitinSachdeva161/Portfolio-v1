import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from '../Layout.jsx'
import Home from '../Home.jsx'

function App() {
  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <Layout currentPageName="Home">
            <Home />
          </Layout>
        } 
      />
    </Routes>
  )
}

export default App

