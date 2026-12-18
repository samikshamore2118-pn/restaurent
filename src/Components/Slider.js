import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function SimpleSlider() {

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <Slider {...settings}>

      <div className="banner-img">
        <img
          src={require("../assets/banner2.png")}
          alt="banner2"
          className="banner"
        />
      </div>
      <div className="banner-img">
        <img
          src={require("../assets/banner3.png")}
          alt="banner3"
          className="banner"
        />
      </div>
      <div className="banner-img">
        <img
          src={require('../assets/banner4.png')}
          alt="banner4"
          className="banner"
        />
      </div>
    </Slider>
  );
}

export default SimpleSlider;