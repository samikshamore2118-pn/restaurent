import Footer from './Footer';
import Header from './Header';
function Contact() {
    return (
        <>
<Header/>
            <div className='about-main'>
                <span>SAY HELLO</span>
                <h1>Contact Us</h1>
                <p>We would love to hear from you.</p>
            </div>

            <div className="contact-container">
                <div className="contact-section">
                    <div>
                        <p className="contact-p">GET IN TOUCH</p>
                        <h2 className="contact-h2">
                            Let's talk about food.
                            </h2>
                <p className="contact-text"><span>Address:</span>  Your Restaurant Address, Your City</p>
                <p className="contact-text"><span>Phone:</span>+91 1234567890</p>
                <p className="contact-text"><span>Email:</span> hello@restaurasnt.com</p>
                <p className="contact-text"><span>Opening:</span> 10:00 AM – 11:00 PM</p>
                    </div>
                    </div>
                    </div>
<Footer/>
        </>

                );
}
                export default Contact;