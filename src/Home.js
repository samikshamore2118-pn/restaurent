import Footer from './Components/Footer';
import Header from './Components/Header';

function Home() {
    return (
        <>
        <Header/>
            <div className='main-section'>
                <img src={require('./assets/home2.png')} className='img_header' />
                <div class="content">
                    <p>GOOD FOOD · GOOD MOOD</p>
                    <h1 className='main'>
                        Delicious moments,<br />
                        <h3>made fresh.</h3>
                        <div className='text'>A little taste of happiness in every bite. Discover fresh ingredients,<br /> beautiful flavours and warm hospitality.</div>
                    </h1>
                    <button className="menu-btn">
                        Explore Menu <span>↗</span>
                    </button>
                    <a className='story' href="">Discover our story <span className='arrow'>→</span></a>
                    <hr className='line'></hr>
                </div>


                <div className="why-section">
                    <p className="why-title">WHY CHOOSE US</p>
                    <h2>Why People Love <span>Our Restaurant</span></h2>

                    <div className="why-container">

                        <div className="why-card">
                            <h3>Fresh Food</h3>
                            <p>We serve fresh and quality food every day.</p>
                        </div>

                        <div className="why-card">
                            <h3> Expert Chefs</h3>
                            <p>Our experienced chefs prepare delicious meals.</p>
                        </div>

                        <div className="why-card">
                            <h3> Fast Service</h3>
                            <p>We provide quick and friendly service.</p>
                        </div>

                        <div className="why-card">
                            <h3>Best Quality</h3>
                            <p>Customer satisfaction is our first priority.</p>
                        </div>

                    </div>
                </div>

                <div className="review-section">

                    <p className="section-title">WHAT OUR GUESTS SAY</p>

                    <h2>Customer <span>Reviews</span></h2>

                    <p className="section-description">
                        Real feedback from our valued customers who love
                        our food, ambience and service.
                    </p>

                    <div className="Review-container">

                        <div className="review-card">

                            <img src={require('./assets/custmoer1.png')} />

                            <div className="stars">★★★★★</div>

                            <h3>Priya Sharma</h3>

                            <p className="customer-review">Happy Customer</p>

                            <p className="review">
                                "The food was amazing and the ambience is just
                                perfect. Highly recommended!"
                            </p>

                        </div>

                        <div className="review-card">

                            <img src={require('./assets/custmoer3.png')} />

                            <div className="stars">★★★★★</div>

                            <h3>Rahul Patel</h3>

                            <p className="customer-review">Happy Customer</p>

                            <p className="review">
                                "Great service, delicious food and a wonderful
                                dining experience."
                            </p>

                        </div>

                        <div className="review-card">

                            <img src={require('./assets/customer2.png')} />

                            <div className="stars">★★★★★</div>

                            <h3>Sneha Mehta</h3>

                            <p className="customer-review">Happy Customer</p>

                            <p className="review">
                                "A cozy place with excellent food.
                                We loved it!"
                            </p>

                        </div>

                    </div>

                </div>


            </div>
            <div className='home-banner'>
                <div className='banner-h'>
                   
                </div>
            </div>
            <Footer />
        </>

    );
}
export default Home;