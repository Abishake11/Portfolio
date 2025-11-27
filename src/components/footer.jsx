import './footer.css';
import logo from '../assets/logo.png';
import CircularText from '../animations/circular';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
    return (
        <>
            <div className="footer">
                <div className="row">
                    <div className="col-md-3">
                        <img src={logo} alt="" className='logo' />
                        <CircularText
                            text="MERN*WEB*DEVELOPER*"
                            onHover="speedUp"
                            spinDuration={20}
                            className="custom-class circle"
                        />
                    </div>
                    <div className="col-md-9">
                        <div className="d-flex">
                            <div>
                                <h3>contact </h3>
                                <p>ABISHAKE V</p>
                                <p>gmail : akviswalingam2002@gmail.com</p>
                                <p>contact : 8754774013</p>
                            </div>
                            <div className='icons'>
                                 <h3>Find me here</h3>
                                 <div>
                                   <FaGithub className='ic' /> <a href="https://github.com/Abishake11">Github</a>
                                 </div>
                                 <div>
                                 <FaLinkedin className='ic' /> <a href="https://www.linkedin.com/in/abishake11">Linkedin</a>
                                 </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
export default Footer