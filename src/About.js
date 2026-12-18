import Header from './Components/Header';
import Footer from './Components/Footer';
function About() {
    return (
        <>
        <Header/>
            <div className='about-main'>
                <span>OUR STORY</span>
                <h1>About Us</h1>
                <p>Good food brings people together.</p>
            </div>
            <div className='about-section'>
                <img src={require('./assets/about.2.png')} className='about_img' />
                <div className='img_container'>
                </div>
                <div className='hero-tag'>
                    <div className='p-name'>Since 2015</div>
                    <div className='P-text'>Serving happiness</div>
                </div>
            </div>
            <div className='paragraph'>
                <p class="copy">WELCOME TO DELISSIO</p>
                <h2 className='Heading'>
                    We serve more than <br />
                    <p className='Heading_text'>just food.</p>
                    <p className='para'>At Delissio, every dish begins with carefully selected ingredients <br /> and a love for great cooking. Come for the food, stay for the <br /> atmosphere, and leave with a smile.</p>
                    <a className="text-link" href="">More about us <span className='link-color'>→</span></a>
                    <hr className='more-line'></hr>
                </h2>
            </div>
            <div className="mission-section">

                <p className="mission-title">OUR GOALS</p>

                <h2>Our Mission <span>& Vision</span></h2>

                <div className="mission-container">

                    <div className="mission-card">
                        <h3>Our Mission</h3>

                        <p>
                            To serve fresh, delicious and high-quality
                            food while providing excellent service
                            and customer satisfaction.
                        </p>
                    </div>

                    <div className="mission-card">
                        <h3>Our Vision</h3>

                        <p>
                            To become a trusted and favourite restaurant
                            by offering great food, a friendly atmosphere
                            and memorable dining experiences.
                        </p>
                    </div>

                </div>
            </div>
<Footer/>
        </>
    );
}
export default About;