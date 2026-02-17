import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';

import image7 from '../assets/images/pimg2.avif';
import image8 from '../assets/images/pimg3.avif';
import image9 from '../assets/images/pimg4.jpg';
import image10 from '../assets/images/pimg5.jpg';
import image11 from '../assets/images/pimg6.jpg';
import image12 from '../assets/images/pimg7.jpg';
import image13 from '../assets/images/pimg10.avif';
import image14 from '../assets/images/pimg9.jpg';







import { FaSeedling, FaTools, FaTint, FaTractor, FaLeaf } from "react-icons/fa";
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Products() {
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

     

      {/* Category Boxes */}
      <section className="agroCategoryWrapper">
        <h2 className="agroSectionTitle">SHOP BY CATEGORY</h2>

        <div className="agroCategoryGrid">

          <div className="agroCategoryBox">
            <FaSeedling className="agroIconStyle" />
            <h4>Seeds</h4>
            <p>High-quality hybrid & organic seeds.</p>
          </div>

          <div className="agroCategoryBox">
            <FaLeaf className="agroIconStyle" />
            <h4>Fertilizers</h4>
            <p>Nutrient-rich solutions for soil health.</p>
          </div>

          <div className="agroCategoryBox">
            <FaTools className="agroIconStyle" />
            <h4>Farm Tools</h4>
            <p>Durable equipment for daily farming.</p>
          </div>

          <div className="agroCategoryBox">
            <FaTint className="agroIconStyle" />
            <h4>Irrigation</h4>
            <p>Efficient watering & drip systems.</p>
          </div>

          <div className="agroCategoryBox">
            <FaTractor className="agroIconStyle" />
            <h4>Machinery</h4>
            <p>Modern tools to improve productivity.</p>
          </div>

        </div>
      </section>

      
        

    </div>
  

    
{/* Featured Products */}
      <section className="agroProductSection">
        <h2 className="agroSectionTitle">Featured Supplies</h2>

        <div className="agroProductGrid">

          <div className="agroProductCard">
            <h5>Organic Paddy Seeds</h5>
            <p>Traditional variety with high yield.</p>
            <button className="agroSecondaryBtn">View Details</button>
          </div>

          <div className="agroProductCard">
            <h5>Neem Bio Pesticide</h5>
            <p>Natural protection for crops.</p>
            <button className="agroSecondaryBtn">View Details</button>
          </div>

          <div className="agroProductCard">
            <h5>Drip Irrigation Kit</h5>
            <p>Save water. Improve growth.</p>
            <button className="agroSecondaryBtn">View Details</button>
          </div>

        </div>
      </section>


          

      

    
  
            


     

   

 





<section class="py-5">
  <div class="container">

    
    <div class="text-center mb-5">
      <h2 class="fw-bold">Our Farm Products</h2>
      <p class="text-muted">Quality supplies to support better farming.</p>
    </div>

    <div class="row g-4">

      
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body text-center">
            <i class="bi bi-flower1 fs-1 text-success"></i>
            <h5 class="mt-3">Paddy Seeds</h5>
            <p class="text-muted">High yield paddy seed suitable for all seasons.</p>
            <h6 class="text-success">₹850 / Bag</h6>
            <a href="tel:+919876543210" class="btn btn-success mt-2">
              Call to Order
            </a>
          </div>
        </div>
      </div>

      
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body text-center">
            <i class="bi bi-droplet-half fs-1 text-success"></i>
            <h5 class="mt-3">Organic Fertilizer</h5>
            <p class="text-muted">Improves soil fertility and crop growth naturally.</p>
            <h6 class="text-success">₹600 / Bag</h6>
            <a href="tel:+919876543210" class="btn btn-success mt-2">
              Call to Order
            </a>
          </div>
        </div>
      </div>

      
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body text-center">
            <i class="bi bi-basket fs-1 text-success"></i>
            <h5 class="mt-3">Cattle Feed</h5>
            <p class="text-muted">Nutritious feed for healthy milk production.</p>
            <h6 class="text-success">₹1,200 / Bag</h6>
            <a href="tel:+919876543210" class="btn btn-success mt-2">
              Call to Order
            </a>
          </div>
        </div>
      </div>


      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body text-center">
            <i class="bi bi-tools fs-1 text-success"></i>
            <h5 class="mt-3">Hand Farming Tools</h5>
            <p class="text-muted">Durable tools for everyday agricultural work.</p>
            <h6 class="text-success">From ₹350</h6>
            <a href="tel:+919876543210" class="btn btn-success mt-2">
              Call to Order
            </a>
          </div>
        </div>
      </div>

      
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body text-center">
            <i class="bi bi-leaf fs-1 text-success"></i>
            <h5 class="mt-3">Organic Pesticide</h5>
            <p class="text-muted">Eco-friendly protection from pests and diseases.</p>
            <h6 class="text-success">₹450 / Litre</h6>
            <a href="tel:+919876543210" class="btn btn-success mt-2">
              Call to Order
            </a>
          </div>
        </div>
      </div>

      
      <div class="col-md-4">
        <div class="card h-100 shadow-sm border-0">
          <div class="card-body text-center">
            <i class="bi bi-tree fs-1 text-success"></i>
            <h5 class="mt-3">Saplings</h5>
            <p class="text-muted">Healthy nursery plants ready for cultivation.</p>
            <h6 class="text-success">₹50 / Plant</h6>
            <a href="tel:+919876543210" class="btn btn-success mt-2">
              Call to Order
            </a>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>








<div className="row g-4">
  <h3 className="mt-4"> ROOTS OF OUR WORK</h3>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image7} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image8} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image9} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image10} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image11} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image12} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

        <div className="col-6 col-md-4 col-lg-3">
            <img src={image13} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

<div className="col-6 col-md-4 col-lg-3">
            <img src={image14} class="img-fluid" alt=""/>
            <h6 className="mt-2 text-center"></h6>
        </div>

    </div>




      




  

















<footer class="bg-success text-light pt-5 pb-3">
  <div class="container">

    <div class="row">


      <div class="col-md-4 mb-4">
        <h4>Farm Care Supplies</h4>
        <p>
          Supporting farmers with quality seeds, tools, and irrigation products.
          Growing agriculture with trust and sustainability.
        </p>
        <p >Serving farmers since 2010 🌱</p>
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

export default Products;
