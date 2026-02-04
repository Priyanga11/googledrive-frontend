import React from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Activate from './pages/Activate'
import Dashboard from './pages/Dashboard'

function App () {
  return (
      <Router>
        <ToastContainer/>
        <Routes>
          <Route path='/login' element={<Login/>}/>
          <Route path='/registe' element={<Register/>}/>
          <Route path='/forgot-password' element={<ForgotPassword/>}/>
          <Route path='/reset-password/:token' element={<ResetPassword/>}/>
          <Route path='/activate/:token' element={<Activate/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/' element={<Login/>}/>
        </Routes>
      </Router>
  )
}

export default App
