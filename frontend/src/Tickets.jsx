import logoImg from './assets/logo.png'
import TicketBar from './TicketBar';

function Tickets(){
    return <div>
        <section id="top">
            <header>
                <div className="logo">    
                    <img src={logoImg} width="30%" height="90%"/>
                </div>
                                            
                <h2 style={{ marginTop: '24px', marginLeft: '32px' }}><b>IT Dashboard</b></h2>
            </header>
        </section>

        <section id="center">
            <h1><b>Tickets</b></h1>
            <div className="ticketlist">
                <TicketBar ticketName="Login Information Assisstance" raisedBy="John Doe" assignedTo="Keith Grimes"/>
                <TicketBar ticketName="Password" raisedBy="Jane Doe" assignedTo="Keith Grimes"/>
                <TicketBar ticketName="Two Factor Authentication HELP!!" raisedBy="Bohn Joe" assignedTo="Keith Grimes"/>
            </div>
        </section>
    </div>
}

export default Tickets;