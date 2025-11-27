import './home.css';
import img from '../assets/passport.png';
import logo from '../assets/logo.png';

import CircularText from '../animations/circular';
import ShinyText from '../animations/shiny';
import Resumebutton from '../animations/button';

function Home() {

    return (
        <>
            <div className="banner">
                <div className="container">
                    <div className="banner-wrapper">
                        <div className="row">
                            <div className="col-md-6 left">
                                <img src={logo} alt="" className='logo' />
                                <CircularText
                                    text="MERN*WEB*DEVELOPER*"
                                    onHover="speedUp"
                                    spinDuration={20}
                                    className="custom-class circle"
                                />
                                <img src={img} alt="" width="300px" className='pass' />
                            </div>
                            <div className="col-md-6 right">
                                <ShinyText
                                    text="ABISHAKE"
                                    disabled={false}
                                    speed={3}
                                    className='custom-class name'
                                />
                                <p>WEB DEVELOPER</p>
                                <p>I’m Abishake Viswalingam, a MERN stack Web Developer passionate about creating responsive and user-friendly web applications. Skilled in HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB, I focus on building clean, efficient, and performance-driven solutions. I’ve contributed to real-world projects during my internship at TripleM InfoTech Solutions and developed several live and full-stack applications showcasing creativity and functionality.</p>
                                <Resumebutton/>
                            </div>
                     
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Home