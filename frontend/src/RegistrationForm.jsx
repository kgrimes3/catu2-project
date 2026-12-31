import { useState } from 'react'
import RegistrationResults from './RegistrationResults';

async function handleRegistrationSubmit(event) {
    const messageElement = document.getElementById('registration-message');
    const registration = {
        username: event.target.username.value,
        department: event.target.department.value,
        equipment: event.target.equipment.value
    };

    console.log('Form submitted:', event);
    console.log('Action:', event.target.action.value);
    console.log('Username:', registration.username);
    console.log('Department:', registration.department);
    console.log('Equipment:', registration.equipment);

    try {
        const response = await fetch('http://127.0.0.1:8000/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(registration)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log('Registration successful:', result);
        // onRegistrationComplete(registration);
        //messageElement.textContent = 'Registration successful!';
        //messageElement.style.color = 'green'; 

        return registration;
    } catch (error) {
        console.error('Error registering user:', error);
        
        //messageElement.textContent = 'Error registering user.';
        //messageElement.style.color = 'red'; 
    }

    return null;
}

async function handleLookupSubmit(event) {
    const messageElement = document.getElementById('registration-message');
    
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
            //messageElement.textContent = 'User not found.';
            //messageElement.style.color = 'red'; 
        } else {
            //messageElement.textContent = 'Lookup successful! Equipment: ' + result;
            //messageElement.style.color = 'green'; 
            //onLookupComplete(json.parse(result));
        }

        return {username: event.target.username.value, department: event.target.department.value, equipment: result};
    } catch (error) {
        console.error('Error looking up user:', error);
        messageElement.textContent = 'Error looking up user.';
        messageElement.style.color = 'red'; 
    }

    return null;
}

async function handleSubmit(event){
    const action = event.target.action.value;

    if(action=="register"){
        return handleRegistrationSubmit(event);
    }
    else if(action=="lookup"){
        return handleLookupSubmit(event);
    }
}

function RegistrationForm() {
    const [selectedAction, setSelectedAction] = useState('register');
    const [showResults, setShowResults] = useState(false);
    const [actionResults, setActionResults] = useState({});
    
    const submit = function(e) {
        e.preventDefault();
        handleSubmit(e).then(setActionResults);
        setShowResults(true);
    }

    return (
        <form onSubmit={(event) => submit(event)}>
            <label htmlFor="action"><b>Action</b></label>
            <select name="action" id="action" value={selectedAction} onChange={(e) => setSelectedAction(e.target.value)} required>
                <option value="register">Register</option>
                <option value="lookup">Lookup</option>
            </select>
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
            {selectedAction !== 'lookup' && <div style={{display: 'flex', flexDirection: 'column'}}>
                <label htmlFor="equipment"><b>Equipment</b></label>
                <select name="equipment" id="equipment" required>
                    <option value="">Select equipment</option>
                    <option value="laptop">Loaner Laptop</option>
                    <option value="monitor">Monitor</option>
                    <option value="keyboard">Keyboard</option>
                    <option value="mouse">Mouse</option>
                </select>
            </div>
            }
            <button type="submit"><b>Submit</b></button>
            <h2 id="registration-message">
                {showResults && actionResults.equipment != "User not found" && <RegistrationResults 
                username={actionResults.username} 
                department={actionResults.department}
                equipment={actionResults.equipment}
                />}
                {showResults && actionResults.equipment == "User not found" && <h2 style={{color: 'red'}}>
                    User not found
                </h2>
                }
            </h2>
            
            
        </form>
        
    );
}

export { RegistrationForm };