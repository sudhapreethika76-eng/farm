import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/pimg1.avif';
import image2 from '../assets/images/image2.avif';







import { FaShoppingCart, FaLightbulb, FaTruck } from "react-icons/fa";


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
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
                    className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                  >
                    Login
                  </Link>
         
          </li>
          
          </ul>
    </div>



  </div>
</nav>
      

      
      
    
          
    
            

    <div className="agroHomeContainer">

      {/* Banner Section */}
      <section className="agroBannerSection">
        <img
          src={image1}
          alt="Farm Banner"
          className="agroBannerImage"
        />
        <div className="agroBannerOverlay">
          <h1>Your Trusted Farm Supply Partner</h1>
          <p>Quality Products for Better Yield & Healthy Growth</p>
          <Link to="/Products" className="agroPrimaryBtn">Explore Products</Link>
        </div>
      </section>

      
        

      




    
    <section className="farmAboutWrapper">

      {/* Top 3 Service Boxes */}
      <div className="farmServiceRow">

        <div className="farmServiceCard">
          <FaShoppingCart className="farmServiceIcon" />
          <h4>Farm Supply Sales</h4>
          <p>Providing quality seeds, fertilizers and tools for better farming.</p>
        </div>

        <div className="farmServiceCard">
          <FaLightbulb className="farmServiceIcon" />
          <h4>Expert Guidance</h4>
          <p>Smart farming solutions and seasonal crop advice.</p>
        </div>

        <div className="farmServiceCard">
          <FaTruck className="farmServiceIcon" />
          <h4>Fast Delivery</h4>
          <p>Reliable delivery directly to your farm or village.</p>
        </div>

      </div>

      {/* Vision Mission Section */}
      <div className="farmVisionMissionRow">

        {/* Left Content */}
        <div className="farmTextContent">
          <h3>Our Vision</h3>
          <p>
            To empower farmers with modern agricultural supplies and knowledge
            that improve productivity while protecting soil and nature.
          </p>

          <h3>Our Mission</h3>
          <p>
            We aim to deliver trusted farm products, practical guidance, and
            affordable solutions that help farmers achieve better harvests every season.
          </p>

          <p>
            By combining tradition with innovation, we support sustainable
            agriculture and long-term farming success.
          </p>
        </div>

        {/* Right Image */}
        <div className="farmImageContent">
          <img
            src={image2}
            alt="Plant"
            className="farmPlantImage"
          />
        </div>

      </div>

    </section>
  






<section className="py-5" style={{ backgroundColor: "#f5f9f4" }}>
  <div className="container">

    <div className="text-center mb-5">
      <h2 className="fw-bold">Why Choose Us</h2>
      <p className="text-muted">
        Your trusted partner for quality farming supplies and reliable support.
      </p>
    </div>

    <div className="row">

      <div className="col-md-4 mb-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
          <div style={{ fontSize: "40px" }}>🌱</div>
          <h5 className="mt-3">High Quality Seeds</h5>
          <p className="text-muted">
            We provide certified seeds that ensure better germination and higher yield.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
          <div style={{ fontSize: "40px" }}>🚜</div>
          <h5 className="mt-3">Complete Farm Supplies</h5>
          <p className="text-muted">
            Tools, fertilizers, irrigation items — everything farmers need in one place.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
          <div style={{ fontSize: "40px" }}>💰</div>
          <h5 className="mt-3">Affordable Pricing</h5>
          <p className="text-muted">
            Farmer-friendly prices to support sustainable agriculture without burden.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
          <div style={{ fontSize: "40px" }}>🌾</div>
          <h5 className="mt-3">Expert Guidance</h5>
          <p className="text-muted">
            Get advice on crop care, soil health, and product usage from experienced staff.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
          <div style={{ fontSize: "40px" }}>📦</div>
          <h5 className="mt-3">Fresh Stock Always</h5>
          <p className="text-muted">
            We maintain fresh inventory so farmers receive effective and safe products.
          </p>
        </div>
      </div>

      <div className="col-md-4 mb-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 text-center">
          <div style={{ fontSize: "40px" }}>🤝</div>
          <h5 className="mt-3">Trusted by Farmers</h5>
          <p className="text-muted">
            We build long-term relationships through honest service and dependable supplies.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>


      
          
















      {/* Call to Action */}
      <section className="agroCtaSection">
        <h2>Helping Farmers Grow Smarter 🌾</h2>
        <p>Reliable supplies • Expert support • Better harvest</p>
        <Link to="/Contact" className="agroPrimaryBtn">Contact Store</Link>
      </section>

    </div>
  

    

         <br></br> 

      

    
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

export default Home;
