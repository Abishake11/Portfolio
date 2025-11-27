import './skills.css';
 
import Card1 from '../animations/card1';
import Card2 from '../animations/card2';
import Card3 from '../animations/card3';
import Card4 from '../animations/card4';

function Skills() {

    return (
        <>
            {/* skills section */}
            <div className="skills">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <h2>SKILLS</h2>

                            <div className="d-flex">
                                <ul>
                                    <li>Html</li>
                                    <li>Css</li>
                                    <li>Bootstrap</li>
                                    <li>Javascript</li>
                                    <li>React JS</li>
                                </ul>
                                <ul>
                                    <li>Node js</li>
                                    <li>Express js</li>
                                    <li>Mongo DB</li>
                                </ul>
                            </div>

                        </div>

                        <div className="col-md-4">
                            <h2>TOOLS</h2>

                            <div className="d-flex">
                                <ul>
                                    <li>Vs code</li>
                                    <li>Postman</li>
                                    <li>Github</li>
                                    <li>Vercel</li>
                                    <li>Netlify</li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <h2>EDUCATION</h2>

                            <div>
                                <h5>Bsc computer science </h5>
                                <p>Patrician college of arts and science</p>
                                <p>8 CGPA</p>
                            </div>

                            <div>
                                <h5>Msc Information Technology </h5>
                                <p>The New College</p>
                                <p>8.5 CGPA</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* experience section */}
            <div className="experience">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <h2>INTERNSHIP</h2>
                            <h3>WEB DEVELOPER INTERN - TRIPLEM INFOTECH SOLUTIONS </h3>
                            <h4>JUNE 2024 to DEC 2024</h4>
                            <p>During my internship at TripleM InfoTech Solutions, I contributed to key projects such as Ainanban.in and MyVaathi, where I developed responsive layouts and dynamic React components. I also worked on live web projects, including Bismi Leathers, gaining practical experience in building scalable and user-focused web interfaces.</p>
                        </div>
                        <div className="col-md-6">
                            <h2>COURSE</h2>
                            <h3>MERN STACK - WEB DEVELOPMENT</h3>
                            <h4>JAN 2025 to AUG 2025</h4>
                            <p>I completed the MERN Stack Development course at Code99 Academy, Velachery, Chennai, where I strengthened my full-stack development skills and built several innovative projects. My dedication, consistency, and strong project performance throughout the program earned me the Best Performance Award in Batch 6, recognizing my commitment to learning and excellence in web development.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* projects section */}
            <div className="projects">
                <div className="container">
                    <div className="row">
                        <h2>PROJECTS</h2>                            
                        <div className="col-md-3">
                            <Card1 className="ca"/>
                            <h3>24 CRAFTS</h3>
                            <h3>HTML + CSS</h3>
                            <a href="https://creatorsflick.netlify.app/">LIVE DEMO</a>
                        </div>
                        <div className="col-md-3">
                            <Card2 className="ca"/>
                            <h3>BISMI LEATHERS</h3>
                            <h3>JAVASCRIPT</h3>
                            <a href="https://bismileather.com/">LIVE DEMO</a>
                        </div>
                         <div className="col-md-3">
                            <Card3 className="ca"/>
                            <h3>BHAI BIRYANI</h3>
                            <h3>REACT</h3>
                            <a href="https://bhaibiryani.netlify.app/">LIVE DEMO</a>
                        </div>
                         <div className="col-md-3">
                            <Card4 className="ca"/>
                            <h3>FOOD RECIPES </h3>
                            <h3>REACT API INTEGRATION</h3>
                            <a href="https://foodrecipes11.netlify.app/">LIVE DEMO</a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Skills;








