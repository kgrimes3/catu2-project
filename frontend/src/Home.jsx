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
                        
                        <h2 style={{ marginTop: '24px', marginLeft: '32px' }}><b>IT Dashboard</b></h2>
                    </header>
                </section>
        
                <div className="stats-center">
                    <div className="stats">
                        <StatBlock label="Total Equipment" value="150" tooltipContent="Total number of equipment items in the inventory." />
                        <StatBlock label="Active Users" value="200" tooltipContent="Number of users currently active in the system." />
                        <StatBlock label="Maintenance Requests" value="25" tooltipContent="Number of pending maintenance requests." />
                        <StatBlock label="Software Licenses" value="75" tooltipContent="Total number of software licenses available." />
                    </div>
            
                    <div className="charts">
                        <EquipmentBarChart name="Equipment 150" />
                        <SoftwareBarChart name="Software 75" />
                        <DepartmentBarChart name="Department 25" />
                    </div>
                </div>
            </div>
    );
}

export default Home;