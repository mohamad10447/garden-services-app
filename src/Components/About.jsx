import React from "react";
import "../CSS/About.css";

const About = () => {
  return (
    <div>
      <section className="about">
        <div className="flex">
          <div className="image">
            <div className="img1">
              <img
                src="../Images/about-img1.png"
                alt="About Us"
                loading="lazy"
              />
            </div>
            <div className="img2">
              <img src="../Images/about-img2.png" alt="" loading="lazy" />
            </div>
          </div>

          <div className="content">
            <h3>About us</h3>
            <p>
              At Green Haven, gardening and land care isn't just our
              business—it's our heritage. With roots deeply embedded in
              agriculture and land stewardship since the days of our
              great-grandparents, we've been cultivating expertise and passion
              for generations. Since 1995, we've proudly turned this legacy into
              a trusted gardening service, helping our clients create and
              maintain vibrant, healthy outdoor spaces.
            </p>
            <p>
              For us, working with the land isn’t just a job—it’s in our blood.
              From the wisdom passed down through our family to the hands-on
              experience we bring to every project, we’re dedicated to
              delivering exceptional care for your garden. Let us bring our
              decades of knowledge and love for the land to your doorstep, and
              together, we'll grow something truly special.
            </p>
          </div>
        </div>

        <div className="marquee">
          <div className="marquee-content">
            Fall - Winter - Spring - Summer We Are Next To You! With Pleasue and
            honor.
          </div>
        </div>
      </section>

      <section id="about-container">
        <div className="details">
          <h2>Visit one of our agency location</h2>
          <ul>
            <li>
              <i className="fal fa-map"></i>
              <p>Damour, Mon't Leban, Lebanon</p>
            </li>
            <li>
              <i className="fal fa-envelope"></i>
              <p>Green.Haven@gmail.com</p>
            </li>
            <li>
              <i className="fal fa-phone-alt"></i>
              <p>+961 91 905 703</p>
            </li>
          </ul>
        </div>

        <div className="map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13272.648140043648!2d35.4444308446325!3d33.730625918030334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f1d95662c9265%3A0x6ec0d6aa1128078c!2sDamour!5e0!3m2!1sen!2slb!4v1737906238547!5m2!1sen!2slb"
            width="400"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default About;
