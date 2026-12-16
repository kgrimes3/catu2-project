import logoImg from './assets/logo.png'
import './App.css'
import { SoftwareBarChart, EquipmentBarChart, DepartmentBarChart } from './ChartComponents.jsx'
import { StatBlock } from './StatBlock.jsx'
function Home() {
    return (
            <div>
                <section id="top">
                    <header>
                        <div className="logo">    
                            <img src={logoImg} width="30%" height="90%"/>
                        </div>
                        
                        <h2 style={{ marginTop: '24px', marginLeft: '32px' }}><b>Equipment Dashboard</b></h2>
                    </header>
                </section>
        
                <div className="stats-center">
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
                </div>
            </div>
    );
}

export default Home;