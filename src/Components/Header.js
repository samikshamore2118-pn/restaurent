import { Link } from "react-router-dom";

function Header() {
    return (
        <>   
         <header>
            <nav className="navbar">
                <h1 className="logo">Delissio <span>.</span>
                </h1>

                <ul className="navlinks">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/menu">Menu</Link></li>
                    <li><Link to="/gallery">Gallery</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            <div className="btn">
                <button className="header-btn">
                    Booking
                </button>
                <button className="header-btn">
                <Link to='/login'>Login</Link>
                     
                </button>
                </div>
            </nav>
        </header>
        </>

    );
}

export default Header;
