import Footer from './Components/Footer';
import Header from './Components/Header';
import Slider from "./Components/Slider";

function Gellery() {
    return (
        <>
        <Header/>
<div className='about-main'>
        <span>A FEAST FOR THE EYES</span>
        <h1>Gallery</h1>
        <p>Good food looks even better when shared.</p>
        </div>

<div class="story-section">

    <p class="story-title">OUR STORY</p>

    <h2>Our Restaurant <span>Journey</span></h2>

    <p class="story">
        Every great journey begins with a dream. Our restaurant
        started with a passion for cooking and a love for serving
        delicious food.
    </p>

    <div class="story-container">

        <div class="story-card">
            <span>01</span>
            <h3>Our Beginning</h3>
            <p>
                A dream of serving delicious food and creating
                a wonderful dining experience for everyone.
            </p>
        </div>

        <div class="story-card">
            <span>02</span>
            <h3>Our Growth</h3>
            <p>
                Growing with the love, trust and support
                of our happy customers.
            </p>
        </div>

        <div class="story-card">
            <span>03</span>
            <h3>Our Future</h3>
            <p>
                Creating more happy food memories and
                delivering the best dining experience.
            </p>
        </div>

    </div>

    <h3 class="thank">
        Thank You For Being A Part Of Our Journey!
    </h3>

</div>

            <Slider/>
<Footer/>
        </>
    

    );
}
export default Gellery;