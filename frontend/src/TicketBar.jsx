

function TicketBar({ticketName, raisedBy, assignedTo}){
    let minutesAgo = Math.floor(Math.random() * 120);

    return <div style={{display: 'flex', flexDirection: 'column', width: '700px', backgroundColor: '#f4f4f4', borderRadius: '8px', boxShadow: '5px 5px #d0d0d0'}}>
        <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
            <p><span style={{backgroundColor: '#ffbf00ea', borderRadius: '8px'}}><b>NEW</b></span></p>
            <p>{ticketName}</p>
            <p style={{color: '#646464'}}>{minutesAgo} minutes ago</p>
        </div>
        <div style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#ededed', borderRadius: '8px'}}>
            <p>Raised by: <span style={{color: '#dd0044'}}>{raisedBy}</span></p>
            <p style={{}}>Assigned to: <span style={{color: '#11a30cbd'}}>{assignedTo}</span></p>
            <p style={{}}>Priority: <span style={{color: '#4400dd'}}>Low</span></p>
        </div>
    </div>
}

export default TicketBar;