function handleSubmit(event) {
    event.preventDefault();
    console.log('Form submitted:', event);
    console.log('Username:', event.target.username.value);
    console.log('Department:', event.target.department.value);
    console.log('Equipment:', event.target.equipment.value);
}

function RegistrationForm(){
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="username"><b>Username </b></label>
            <input type="text" id="username" name="username" required />
            <label htmlFor="department"><b>Department</b></label>
            <select name="department" id="department" required>
                <option value="">Select a department</option>
                <option value="IT">Information Technology</option>
                <option value="HR">Human Resources</option>
                <option value="Finance">Business</option>
                <option value="Music">Music</option>
                <option value="Environment">Environment</option>
            </select>
            <label htmlFor="equipment"><b>Equipment</b></label>
            <select name="equipment" id="equipment" required>
                <option value="">Select equipment</option>
                <option value="laptop">Loaner Laptop</option>
                <option value="monitor">Monitor</option>
                <option value="keyboard">Keyboard</option>
                <option value="mouse">Mouse</option>
            </select>
            <button type="submit"><b>Register</b></button>
        </form>
    );
}

export default RegistrationForm;