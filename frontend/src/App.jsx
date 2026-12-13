import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navigation from './customer/components/Navigation/navigation'
import Home from './Feature/Toys/Pages/Home'
import { Outlet } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Navigation/> 
      <Outlet/>


      
    </div>
    </>
  )
}

export default App
