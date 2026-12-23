import { useState } from 'react'
import logoImg from './assets/logo.png'
import { RegistrationForm } from './RegistrationForm.jsx'
import RegistrationResults from './RegistrationResults.jsx'

function Registration() {
    const [lookupResult, setLookupResult] = useState(null);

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

            <section className="registration-center">
                <h1 className="registration-title"><b>Registration & Lookup</b></h1>
                <div id="form-panel" className="registration-form-panel">
                    <RegistrationForm onRegistrationComplete={setLookupResult} />
                    {lookupResult && <RegistrationResults {...lookupResult} />}
                </div>
            </section>
        </div>
    );
}

export default Registration;