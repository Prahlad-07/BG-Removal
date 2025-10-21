import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Result from './pages/Result'
import BuyCreadit from './pages/BuyCreadit'
import Navbar from './components/Navbar'
import './index.css'

const App = () => {
  return (
    <div className='min-h-screen big-slate-50'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/result' element={<Result />} />
        <Route path='/buy-credit' element={<BuyCreadit />} />
      </Routes>
    </div>
  )
}

export default App
