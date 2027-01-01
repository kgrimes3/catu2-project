function RegistrationResults({username, department, equipment}){
    return <div className="registration-results" style={{animationDuration: '${500}ms', 
        animationDelay: '${200}ms', opacity: '0'}}>
        <h3>Username</h3>
        <p>{username}</p>
        <h3>Department</h3>
        <p>{department}</p>
        <h3>Equipment</h3>
        <p>{equipment}</p>
    </div>
}

export default RegistrationResults; 