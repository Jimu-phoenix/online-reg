import { Link } from "react-router-dom"
import './Navbar.css'
import { FaUser, FaInfo, FaHome } from 'react-icons/fa';

export default function Navbar(){
    return(
        <ul className="navigation">
            <li><Link className="mylink" to='/'> <FaHome className="icon"/>
             <p>
                Home
            </p></Link></li>

            <li><Link className="mylink" to='/login'> <FaUser className="icon"/>
             <p>
                Login    
            </p></Link></li>

            <li><Link className="mylink" to='/about'> <FaInfo className="icon"/>
             <p>
                About    
            </p></Link></li>
        </ul>
    )
}