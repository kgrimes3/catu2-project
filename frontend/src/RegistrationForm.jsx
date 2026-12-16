async function handleRegistrationSubmit(event) {
    event.preventDefault();
    const messageElement = document.getElementById('registration-message');
    console.log('Form submitted:', event);
    console.log('Username:', event.target.username.value);
    console.log('Department:', event.target.department.value);
    console.log('Equipment:', event.target.equipment.value);

    try {
        const response = await fetch('http://127.0.0.1:8000/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: event.target.username.value,
                department: event.target.department.value,
                equipment: event.target.equipment.value
            })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log('Registration successful:', result);
        messageElement.textContent = 'Registration successful!';
        messageElement.style.color = 'green'; 
    } catch (error) {
        console.error('Error registering user:', error);
        messageElement.textContent = 'Error registering user.';
        messageElement.style.color = 'red'; 
    }
}

async function handleLookupSubmit(event) {
    event.preventDefault();
    const messageElement = document.getElementById('lookup-message');
    console.log('Lookup form submitted:', event);
    console.log('Username:', event.target.username.value);
    console.log('Department:', event.target.department.value);

    try {
        const response = await fetch(`http://127.0.0.1:8000/lookup/${event.target.username.value}/${event.target.department.value}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log('Lookup successful:', result);

        if (result=="User not found") {
            messageElement.textContent = 'User not found.';
            messageElement.style.color = 'red'; 
        } else {
            messageElement.textContent = 'Lookup successful! Equipment: ' + result;
            messageElement.style.color = 'green'; 
        }
    } catch (error) {
        console.error('Error looking up user:', error);
        messageElement.textContent = 'Error looking up user.';
        messageElement.style.color = 'red'; 
    }
}

function RegistrationForm() {
    return (
        <form onSubmit={handleRegistrationSubmit}>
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
            <h2 id="registration-message"></h2>
        </form>
        
    );
}

function LookupForm() {
    return (
        <form onSubmit={handleLookupSubmit}>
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
            <button type="submit"><b>Lookup</b></button>
            <h2 id="lookup-message"></h2>
        </form>
    );
}
export { RegistrationForm, LookupForm };