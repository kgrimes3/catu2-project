import logoImg from './assets/logo.png'
import TicketBar from './TicketBar';
import { useEffect, useRef, useState } from 'react'

async function handleSubmit(event){
    addTicket(event.target.ticketname.value, event.target.raisedby.value, 
        event.target.assignedto.value, event.target.priority.value);
}

async function addTicket(ticketname, raisedby, assignedto, priority){
    const ticket = {
        ticketname: ticketname,
        raisedby: raisedby,
        assignedto: assignedto,
        priority: priority
    };

    try {
        const response = await fetch(`http://127.0.0.1:8000/ticket/add/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(ticket)
        });

        if (!response.ok){
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log("Ticket added!");
    }
    catch (error){
        console.error('Error adding ticket:', error);
    }
}

async function getTickets(){
    try {
        const response = await fetch('http://127.0.0.1:8000/ticket/', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log('Tickets recieved!:', result);
        return result;
    }
    catch (error){
        console.error('Error adding ticket:', error);
    }
    return [];
}

function Tickets(){
    const [ticketList, setTicketList] = useState([]);
    const ticketsFetched = useRef(false);

    const onSubmit = (e) => {
        e.preventDefault();
        handleSubmit(e);
        getTickets().then(setTicketList);
    };

    useEffect(() => {
        getTickets().then(setTicketList);
    }, []);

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
            <form onSubmit={onSubmit}>
                <label htmlFor="ticketname">Ticket Name: </label>
                <input type="text" name="ticketname" id="ticketname" required />
                <label htmlFor="raisedby">Raised By: </label>
                <input type="text" name="raisedby" id="raisedby" required />
                <label htmlFor="assignedto">Assigned To: </label>
                <input type="text" name="assignedto" id="assignedto" required />
                <label htmlFor="priority">Priority Level: </label>
                <select name="priority" required>
                    <option value="">Select a priority level:</option>
                    <option value="Low">Low</option>
                </select>
                
                <button type="submit" style={{margin: 'auto', marginTop: '16px'}}>Add Ticket</button>
             </form>
            <div className="ticketlist">
                {ticketList.map((ticket) => (
                    <TicketBar
                        ticketName={ticket.ticketname}
                        raisedBy={ticket.raisedby}
                        assignedTo={ticket.assignedto}
                    />
                    ))}
            </div>
        </section>
    </div>
}

export default Tickets;