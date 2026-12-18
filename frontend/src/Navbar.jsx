import './App.css'
import { Link } from 'react-router-dom'

function Navbar(){
    return (
        <section id="side">
            <div className="sidebar"> 
                <h2><b>Navigation</b></h2>
                <nav> 
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/registration">Registration</Link></li>
                    <li><Link to="/tickets">Tickets</Link></li>
                </nav>
            </div>
        </section>
    );
}
export default Navbar;