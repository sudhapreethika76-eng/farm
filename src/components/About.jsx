import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/cimg1.jpg';
import image2 from '../assets/images/cimg2.jpg';
import image3 from '../assets/images/cimg3.jpg';

import image4 from '../assets/images/cimg4.jpg';
import image5 from '../assets/images/cimg5.avif';








import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function About() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: ' green' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
    FARM CARE
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/Products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
                  <Link
                    to="/login"
                    className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center">
                  
                    Login
                  </Link>
        </li>
          
          </ul>
    </div>



  </div>
</nav>
      










    <section className="py-5" style={{ background: "#f7f9f4" }}>
      <div className="container">

        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: "#2e5d2e" }}>
            About Our FARM CARE
          </h2>
          <p className="text-muted">
            Supporting local farmers with trusted agricultural solutions.
          </p>
        </div>

        {/* Content Box */}
        <div
          className="mx-auto p-4 shadow-sm rounded"
          style={{ maxWidth: "850px", background: "#ffffff" }}
        >
          <p style={{ lineHeight: "1.8", color: "#555" }}>
            Serving farmers with quality agricultural inputs.
            We supply trusted seeds, fertilizers, and tools to improve yield
            and maintain healthy soil for better farming results.
          </p>

          <div className="row mt-4">

            {/* Experience */}
            <div className="col-md-4 text-center mb-3">
              <div className="p-3 border rounded h-100">
                <h4 className="fw-bold" style={{ color: "#4caf50" }}>
                  10+ Years
                </h4>
                <p className="mb-0 text-muted">Experience in Agricultural Supply</p>
              </div>
            </div>

            {/* Local Support */}
            <div className="col-md-4 text-center mb-3">
              <div className="p-3 border rounded h-100">
                <h4 className="fw-bold" style={{ color: "#4caf50" }}>
                  Local Focus
                </h4>
                <p className="mb-0 text-muted">
                  Dedicated support for nearby farmers and communities
                </p>
              </div>
            </div>

            {/* Genuine Products */}
            <div className="col-md-4 text-center mb-3">
              <div className="p-3 border rounded h-100">
                <h4 className="fw-bold" style={{ color: "#4caf50" }}>
                  100% Genuine
                </h4>
                <p className="mb-0 text-muted">
                  Reliable and certified agricultural products
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
 




    <div>

      
      <section className="py-5" style={{ background: "#6dcf57", color: "#fff" }}>
        <div className="container text-center">

          
          <h2 className="fw-bold mb-5">Our Professional Services</h2>

          <div className="row justify-content-center">

        
            <div className="col-md-4 mb-4">
              <img
                src={image1}
                className="rounded-circle mb-3"
                style={{ width: "220px", height: "220px", objectFit: "cover" }}
                alt=""
              />
              <h5>Quality Farm Inputs</h5>
              <p className="text-light small">
                Supplying trusted agricultural materials for better productivity.
              </p>
              <button className="btn btn-success">Read More</button>
            </div>

          
            <div className="col-md-4 mb-4">
              <img
                src={image2}
                className="rounded-circle mb-3"
                style={{ width: "220px", height: "220px", objectFit: "cover" }}
                alt=""
              />
              <h5>Farmer Consultation</h5>
              <p className="text-light small">
                Guidance on crop care, fertilizers, and soil improvement.
              </p>
              <button className="btn btn-success">Read More</button>
            </div>

        
            <div className="col-md-4 mb-4">
              <img
                src={image3}
                className="rounded-circle mb-3"
                style={{ width: "220px", height: "220px", objectFit: "cover" }}
                alt=""
              />
              <h5>Seasonal Farm Support</h5>
              <p className="text-light small">
                Providing solutions for every season from sowing to harvest.
              </p>
              <button className="btn btn-success">Read More</button>
            </div>

          </div>
        </div>
      </section>

    
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">

          
            <div className="col-md-6">
        
              <h2 className="fw-bold mb-3">
                We Always Ready For Any Farming Needs
              </h2>

              <p className="text-muted">
                We support farmers with reliable seeds, fertilizers, tools,
                and expert advice to improve yield and soil health.
              </p>

              <div className="row mt-4">
                <div className="col-4 text-center">
                  <h6>Customer Satisfaction</h6>
                </div>
                <div className="col-4 text-center">
                  <h6>Field Support</h6>
                </div>
                <div className="col-4 text-center">
                  <h6>Farm Services</h6>
                </div>
              </div>

              <button className="btn btn-success mt-4">Visit Store</button>
            </div>
<br></br>
      
            <div className="col-md-6 text-center mt-3">
              <img
                src={image4}
                className="img-fluid rounded shadow"
                style={{ maxHeight: "420px", objectFit: "cover" }}
                alt=""
              />
            </div>

          </div>
        </div>
      </section>

    
      <section
        className="py-5 text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ background: "rgba(0,0,0,0.6)", padding: "60px 20px" }}>
          <h2 className="fw-bold">Serving Farmers With  10 Years Of Experience</h2>
          <p className="mt-2">Delivering trusted agricultural solutions.</p>
          <Link to="/Contact" className="btn btn-outline-light mt-3">
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  



<br></br>



<section class="py-5" >
  <div class="container">

    <div class="row align-items-center">

      
      <div class="col-md-6 mb-4 mb-md-0">
      

        <h2 class="fw-bold mb-3">
          What Say Our <br></br> Customers
        </h2>

        <p class="text-muted">
          Our farm products help farmers grow better crops using
          trusted seeds, fertilizers, and sustainable farming methods.
          We are proud to support local agriculture with reliable supplies.
        </p>

        <p class="fw-semibold mb-0">★★★★★</p>
        <small class="text-muted">Happy Farmers</small>
      </div>

    
      <div class="col-md-6 text-center">
        <div class="p-2 bg-white shadow rounded-4">
          <img
            src={image5}
            class="img-fluid rounded-4"
            alt="Farm Products"
          />
        </div>
      </div>

    </div>

  </div>
</section>













      
      
    <footer class="bg-success text-light pt-5 pb-3">
  <div class="container">

    <div class="row">


      <div class="col-md-4 mb-4">
        <h4>Farm Care Supplies</h4>
        <p>
          Supporting farmers with quality seeds, tools, and irrigation products.
          Growing agriculture with trust and sustainability.
        </p>
        <p>Serving farmers since 2010 🌱</p>
      </div>

      

    
      <div class="col-md-3 mb-4">
        <h5 class="fw-semibold">Our Products</h5>
        <ul class="list-unstyled">
          <li>🌾 Seeds & Saplings</li>
          <li>🚜 Farming Tools</li>
          <li>💧 Irrigation Items</li>
          <li>🌿 Fertilizers</li>
          <li>🧴 Crop Protection</li>
        </ul>
      </div>

      <div class="col-md-3 mb-4">
        <h5 class="fw-semibold">Contact Us</h5>
        <p class="mb-1"><i class="bi bi-geo-alt"></i> Erode, Tamil Nadu</p>
        <p class="mb-1"><i class="bi bi-telephone"></i> +91 9360814468</p>
        <p class="mb-1"><i class="bi bi-envelope"></i> agrofarm@gmail.com</p>

    
        <div class="mt-3">
          <i class="bi bi-facebook me-3 fs-5"></i>
          <i class="bi bi-whatsapp me-3 fs-5"></i>
          <i class="bi bi-instagram me-3 fs-5"></i>
          <i class="bi bi-youtube fs-5"></i>
        </div>
      </div>

    </div>

    
    <hr class="border-secondary"></hr>


    <div>
      © 2026 AgroFarm Supplies | Designed for Better Farming 🌱
    </div>

  </div>
</footer>

          
    
            

    
      
        

      




    
    

      
        
        
     


      
          
















      
      

    
  


 






















   
          
    
          
    </>
  );
}

export default About;
