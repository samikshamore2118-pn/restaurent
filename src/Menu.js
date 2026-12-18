import Footer from './Components/Footer';
import Header from './Components/Header';
function Menu() {
    return (
        <>
        <Header/>
        <div className='about-main'>
        <span>MADE FRESH FOR YOU</span>
        <h1>Our Menu</h1>
        <p>Find your next favourite dish.</p>
        </div>
            <div className="menu-container">
                <div className="menu-section">
                    <div>
                        <p className="menu-p">A LITTLE BIT OF EVERYTHING</p>
                        <h2 className="menu-h2">
                            Our popular <span >dishes</span>
                            <p className="menu-text">Fresh flavours, familiar favourites and something<br /> new to fall in love with.</p>
                        </h2>
                    </div>

                    <div className="menu-item">
                        <button className="menu"> All dishes </button>
                        <button className="menu-items"> Starters </button>
                        <button className="menu-items"> Main course </button>
                        <button className="menu-items"> Desserts </button>
                    </div>
                    <div className="menu-card-items">
                        <div class="menu-card">
                            <img src={require('./assets/menu1.png')} className='img_header' />

                            <div class="card-content">
                                <div class="price">
                                    <h3>Garden Fresh Salad</h3>
                                    <span>₹189</span>
                                </div>

                                <p>Greens, cherry tomato, house dressing</p>

                            </div>
                        </div>

                        <div class="menu-card">
                            <img src={require('./assets/menu2.png')} className='img_header' />

                            <div class="card-content">
                                <div class="price">
                                    <h3>Creamy Italian Pasta</h3>
                                    <span>₹299</span>
                                </div>

                                <p>Herbs, parmesan, creamy sauce</p>

                        
                            </div>
                        </div>

                        <div class="menu-card">
                            <img src={require('./assets/menu3.png')} className='img_header' />

                            <div class="card-content">
                                <div class="price">
                                    <h3>Delissio Classic Burger</h3>
                                    <span>₹249</span>
                                </div>

                                <p>Grilled patty, cheese, crisp lettuce</p>

                            </div>
                        </div>

                        <div class="menu-card">
                            <img src={require('./assets/menu4.png')} className='img_header' />

                            <div class="card-content">
                                <div class="price">
                                    <h3>Crispy Veg Bites</h3>
                                    <span>₹159</span>
                                </div>

                                <p>Golden crunch with a tangy dip</p>

                            </div>
                        </div>

                        <div class="menu-card">
                            <img src={require('./assets/menu5.png')} className='img_header' />

                            <div class="card-content">
                                <div class="price">
                                    <h3>Berry Delight Cake</h3>
                                    <span>₹179</span>
                                </div>

                                <p>Soft sponge, cream, fresh berries</p>

                            </div>
                        </div>

                        <div class="menu-card">
                            <img src={require('./assets/menu6.png')} className='img_header' />

                            <div class="card-content">
                                <div class="price">
                                    <h3>Classic Ice Cream</h3>
                                    <span>₹129</span>
                                </div>

                                <p>Two scoops, your choice of flavour</p>

                            </div>
                        </div>
                    </div>



                </div>

            </div>

<Footer/>
        </>

    );
}
export default Menu;