import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoutes from './others/ProtectedRoutes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>

      {/* global routes */}
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />

      {/* protected routes */}
      <Route element={<ProtectedRoutes />}>
        <Route path='/' element={<Home />} />
      </Route>

    </Routes>
  )
}

export default App
