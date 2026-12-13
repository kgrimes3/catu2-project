import { useState } from 'react'
import heroImg from './assets/hero.png'
import logoImg from './assets/logo.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { SoftwareBarChart, EquipmentBarChart, DepartmentBarChart } from './BarChartComponent'
import { StatBlock } from './StatBlock'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="layout">

        <section id="side">
          <div className="sidebar"> 
            <h2><b>Navigation</b></h2>
            <nav> 
                <li><a href="#top">Home</a></li>
                <li><a href="#center">Dashboard</a></li>
                <li><a href="#bottom">Contact</a></li>\
            </nav>
          </div>

        </section>

        <div className="content">

          <section id="top">
            <header>
            <div className="logo">    
              <img src={logoImg} width="30%" height="90%"/>
            </div>
            
            <h2 style={{ marginTop: '24px', marginLeft: '32px' }}><b>Equipment Dashboard</b></h2>
            </header>

          </section>


          <section id="center">
            
            <div className="stats">
              <StatBlock label="Total Equipment" value="150" />
              <StatBlock label="Active Users" value="200" />
              <StatBlock label="Maintenance Requests" value="25" />
              <StatBlock label="Software Licenses" value="75" />
            </div>

            <div className="charts">
              <EquipmentBarChart name="Equipment" />
              <SoftwareBarChart name="Software" />
              <DepartmentBarChart name="Department" />
            </div>

          </section>

        </div>

      </div>
    </>
  )
}

export default App
