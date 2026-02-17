import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/vimg1.jpg';









import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Contact() {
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
      

      
      
    
          
    
            

    <section class="py-5" >
  <div class="container">

    
    <div class="text-center mb-5">
      <h2 class="fw-bold">Get In Touch With Us</h2>
      <p class="text-muted">We are here to support farmers. Contact us anytime.</p>
    </div>

    <div class="row g-4">

    
      <div class="col-md-5">
        <div class="p-4 h-100 bg-success text-white rounded shadow">
          <h4 class="mb-4">Contact Information</h4>

          <p>
            <i class="bi bi-geo-alt-fill me-2"></i>
            Erode, Tamil Nadu
          </p>

          <p>
            <i class="bi bi-telephone-fill me-2"></i>
            +91 9360814468
          </p>

          <p>
            <i class="bi bi-envelope-fill me-2"></i>
            farm@gmail.com
          </p>

          <hr class="border-light"></hr>

          <p class="mb-1">Business Hours:</p>
          <small>Mon – Sat : 8.00 AM – 7.00 PM</small>
        </div>
      </div>

    
      <div class="col-md-7">
        <div class="p-4 bg-white rounded shadow">

          <form>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Your Name</label>
                <input type="text" class="form-control" placeholder="Enter name"/>
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label">Phone Number</label>
                <input type="text" class="form-control" placeholder="Enter phone"/>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-control" placeholder="Enter email"/>
            </div>

            <div class="mb-3">
              <label class="form-label">Message</label>
              <textarea class="form-control" rows="4" placeholder="Type your enquiry..."></textarea>
            </div>

            <button type="submit" class="btn btn-success w-100">
              Send Enquiry
            </button>
          </form>

        </div>
      </div>

    </div>

  </div>
</section>

        
          
      
          
<div className="agroHomeContainer">

      {/* Banner Section */}
      <section className="agroBannerSection">
        <img
          src={image1}
          alt="Farm Banner"
          className="agroBannerImage"
        />
        <div className="agroBannerOverlay">
        <h5>Let’s Grow Better Together</h5>
          <p>
We supply trusted agricultural inputs to help farmers improve productivity and soil health.
Visit us or call for genuine products and reliable support.</p>
          </div>
      </section>


</div>



<br></br>








     

    

          

      

    
  <footer class="bg-success text-light pt-5 pb-3">
  <div class="container">

    <div class="row">


      <div class="col-md-4 mb-4">
        <h4>Farm  Care Supplies</h4>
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

export default Contact;
