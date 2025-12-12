import { useState } from "react";
import "../CSS/Home.css";
import { Link } from 'react-router-dom';
import Product from "./Product";

export default function Home() {

    const [currentIndex, setCurrentIndex] = useState(0);

    const sliderImages = [
        "../Images/slider-img1.jpg",
        "../Images/slider-img2.jpg",
    ];

    const handlePaginationClick = (index) => {
        const slider = document.querySelector('.slider-images');
        slider.style.opacity = 0;
        setTimeout(() => {
            setCurrentIndex(index);
            slider.style.opacity = 1;
        }, 400);
    };

    return (
        <div>
            <div className="image-slider">
                <div
                    className="slider-images"
                    style={{ backgroundImage: `url(${sliderImages[currentIndex]})` }}
                ></div>

                <div className="pagination">
                    {sliderImages.map((_, index) => (
                        <div
                            key={index}
                            className={`pagination-btn ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => handlePaginationClick(index)}
                        >
                        </div>
                    ))}
                </div>
            </div>


            <div className="home-container">
                <div className="home-content">
                    <div className="home-text">
                        <h2>Transform Your Outdoor Space</h2>
                        <p>
                            Beautiful, sustainable garden designs for homes, universities,
                            villages, and more. Let us bring your dream garden to life!
                        </p>
                    </div>

                    <div className="home-button">
                        <Link to="/Services">View Our Work</Link>
                    </div>
                </div>

                <div className="home-img">
                    <img src="../Images/home-img.jpeg" alt="" loading='lazy' />
                </div>
            </div>

            <div className="about-container">
                <div className="about-img">
                    <img src="../Images/about-home-img2.png" alt="About Us" loading='lazy' />
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <h2>About Our Gardening Services</h2>
                        <p>
                            We are passionate about transforming outdoor spaces into beautiful, serene, and functional environments.
                            With years of experience in garden design and maintenance.
                            Our team is committed to sustainable practices, ensuring that your garden not only looks stunning but also thrives for years to come.
                        </p>
                    </div>

                    <div className="about-button">
                        <Link to="/About">Discover More</Link>
                    </div>
                </div>
            </div>

            <div className="home-services">
                <h2>Our Gardening Services</h2>
                <div className="service-list">
                    <div className="service-item">
                        <h2>Lawn Care</h2>
                        <p>Professional lawn mowing, fertilization, and maintenance.</p>
                    </div>

                    <div className="service-item">
                        <h2>Landscape Design</h2>
                        <p>Custom landscape designs tailored to your preferences.</p>
                    </div>

                    <div className="service-item">
                        <h2>Planting Services</h2>
                        <p>Expert planting of flowers, shrubs, and trees.</p>
                    </div>
                </div>

                <Link to={"/Services"} className="see-more">See More</Link>
            </div>
            <div className="home-shop">
    <h2 className="latestProducts">Our Latest Products</h2>

    <Product limit={3} />

    <Link to={"/GardenShop"} className="load-more">Shop Now</Link>
</div>

            <div className="home-contact">
                <div className="content">
                    <h3>Have any questions?</h3>
                    <p>
                        If you have questions or just want to get in touch, contact us. We look forward to hearing from you.
                    </p>
                    <Link to={"/Contact"}>Contact</Link>
                </div>
            </div>
        </div>
    );
}