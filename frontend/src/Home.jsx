import logoImg from './assets/logo.png'
import './App.css'
import { SoftwareBarChart, EquipmentBarChart, DepartmentBarChart, RevenueLineChart } from './ChartComponents.jsx'
import { StatBlock } from './StatBlock.jsx'
import { HiArrowUp } from "react-icons/hi";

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
                        <StatBlock label="Total Equipment" value="150" statUp="true" tooltipContent="Total number of equipment items in the inventory." bgColor="#f4f4f4"/>
                        <StatBlock label="Active Users" value="200" statUp="true" tooltipContent="Number of users currently active in the system." bgColor="#f4f4f4"/>
                        <StatBlock label="Maintenance Requests" value="25" statDown="true" tooltipContent="Number of pending maintenance requests." bgColor="#f4f4f4"/>
                        <StatBlock label="Software Licenses" value="75" statDown="true" tooltipContent="Total number of software licenses available."bgColor="#f4f4f4" />
                    </div>
            
                    <div className="charts">
                        <EquipmentBarChart name="Equipment 150" />  
                        <SoftwareBarChart name="Software 75" />
                        <DepartmentBarChart name="Department 25" />
                    </div>
                </div>

                <div className="tickets">
                    <h2><b>Tickets</b></h2>
                    <div style={{display: 'flex', justifyContent: 'center'}}>
                        <StatBlock label="All Tickets" value="77" statUp="true" tooltipContent="Total number of all tickets in the IT Help Desk system, resovled or unresovled." bgColor="#e4e4e4"/>
                        <StatBlock label="Open Tickets" value="20" statDown="true" tooltipContent="Number of unresolved tickets in the IT Help Desk system." bgColor="#e4e4e4"/>
                        <StatBlock label="Unassigned Tickets" value="7" statUp="true" tooltipContent="Number of unresovled tickets that have not been assigned to an associate." bgColor="#e4e4e4"/>
                        <StatBlock label="Closed Tickets" value="50" statUp="true" tooltipContent="Number of tickets that have been resolved and closed by an associate." bgColor="#e4e4e4"/>
                    </div>
                </div>

                <div className="revenue">
                    <h2><b>Revenue</b></h2>
                    <RevenueLineChart />
                </div>
            </div>
    );
}

export default Home;