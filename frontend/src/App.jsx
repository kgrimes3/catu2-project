import { useState } from 'react'
import heroImg from './assets/hero.png'
import logoImg from './assets/logo.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { SoftwareBarChart, EquipmentBarChart, DepartmentBarChart } from './BarChartComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="top">
        <header>

        <div className="logo">    
          <img src={logoImg} width="30%" height="90%"/>
        </div>
        
        <h2 style={{ marginTop: '12px' }}><b>Equipment Dashboard</b></h2>
        </header>
      </section>

      <section id="center">
        <div className="charts">
          <EquipmentBarChart name="Equipment" />
          <SoftwareBarChart name="Software" />
          <DepartmentBarChart name="Department" />
        </div>
      </section>
      <section id="spacer"></section> 
    </>
  )
}

export default App
