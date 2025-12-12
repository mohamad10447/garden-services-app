import React from 'react';
import '../CSS/Services.css';

const Services = () => {
    return (
        <div className="services-container">
            <h1>Our Services</h1>
            <div className="services">
                <div className="service">
                    <h2>Lawn Care</h2>
                    <p>We provide comprehensive lawn care services to keep your grass lush and healthy.</p>
                </div>

                <div className="service">
                    <h2>Landscape Design</h2>
                    <p>Our team will help you design a beautiful landscape that enhances your outdoor space.</p>
                </div>

                <div className="service">
                    <h2>Planting Services</h2>
                    <p>Expert planting of flowers, shrubs, and trees.</p>
                </div>

                <div className="service">
                    <h2>Planting & Maintenance</h2>
                    <p>We offer planting and ongoing maintenance services for all types of plants.</p>
                </div>

                <div className="service">
                    <h2>Garden Cleanup</h2>
                    <p>Let us help you with seasonal garden cleanup to keep your garden looking its best.</p>
                </div>

                <div className="service">
                    <h2>Garden Maintenance</h2>
                    <p>Regular maintenance to keep your garden healthy and vibrant.</p>
                </div>

                <div className="service">
                    <h2>Weed Control</h2>
                    <p>Effective weed management solutions for your garden.</p>
                </div>
            </div>
        </div>
    );
};

export default Services;