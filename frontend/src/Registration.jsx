import logoImg from './assets/logo.png'
import RegistrationForm from './RegistrationForm.jsx'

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

            <section id="center">
                <h1><b>Registration Page</b></h1>
                <h2>Need to register equipment?</h2>
                <RegistrationForm />
            </section>
        </div>
    );
}

export default Registration;