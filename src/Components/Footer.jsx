import React from 'react';
import '../CSS/Footer.css';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer">
            
            <div className="footer-content">
                <h2>Green Haven</h2>
                <p>Your one-stop solution for all gardening needs.</p>
                <ul className="footer-links">
                    <li><Link to="/Home"> Home </Link> </li>
                    <li><Link to="/About"> About </Link></li>
                    <li><Link to="/Services"> Services </Link></li>
                    <li><Link to="/GardenShop"> Our Garden </Link></li>
                    <li><Link to="/Contact"> Contact </Link></li>
                </ul>
                {/* Social Media Links */}
                <div className="social-media">
                    <a href="https://www.instagram.com/fakhreddinegardeningservices?igsh=MXY2eHBwMGtiZDdvNQ==" target="_blank" rel="noopener noreferrer">
                        <FaFacebook className="social-icon" />
                    </a>

                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <FaInstagram className="social-icon" />
                    </a>

                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 Green Haven. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;