import logoImg from './assets/logo.png'
import { RegistrationForm, LookupForm } from './RegistrationForm.jsx'

function Registration() {
    return (
        <div>
            <section id="top">
                <header>
                    <div className="logo">    
                        <img src={logoImg} width="30%" height="90%"/>
                    </div>
                                    
                    <h2 style={{ marginTop: '24px', marginLeft: '32px' }}><b>Equipment Dashboard</b></h2>
                </header>
            </section>

            <section className="registration-center">
                <h1 className="registration-title"><b>Registration & Lookup</b></h1>
                <div className="registration-form-panel">
                    <h2>Need to register equipment?</h2>
                    <RegistrationForm />
                </div>
                <div className="registration-form-panel">
                    <h2>Need to lookup equipment?</h2>
                    <LookupForm />
                </div>
            </section>
        </div>
    );
}

export default Registration;