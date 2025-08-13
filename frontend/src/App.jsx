import { Home } from 'lucide-react'
import { useState } from 'react'
import { BrowserRouter as Router ,Routes ,Route } from 'react-router-dom'
import HomePage from './components/ui/pages/HomePage'
import Register from './components/ui/pages/Register'
import LoginPage from './components/ui/pages/LoginPage'
import Navbar from './components/ui/Navbar/Navbar'
import DashboardPage from './components/ui/pages/DashboardPage'

function App() {
  const [count, setCount] = useState(0)

  return (
  <Router>

<Navbar/>
  <Routes>
    <Route path='/' element={<HomePage/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/login' element={<LoginPage/>}/>
    <Route path='/dashboard' element={<DashboardPage/>}/>
  </Routes>
  </Router>
  )
}

export default App
