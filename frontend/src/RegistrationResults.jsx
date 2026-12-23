function RegistrationResults({username, department, equipment}){
    

    return <div className="registration-results">
        <h3>Username</h3>
        <p>{username}</p>
        <h3>Department</h3>
        <p>{department}</p>
        <h3>Equipment</h3>
        <p>{equipment}</p>
    </div>
}

export default RegistrationResults; 