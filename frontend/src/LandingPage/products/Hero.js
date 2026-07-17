import React from 'react'
function Hero() {
    return ( 
              <div className="container py-5 mb-3">
  <div className="row text-center justify-content-center align-items-center">
    <div className="col-12 d-flex flex-column align-items-center">
      
      <h1 className="mt-2">Technology</h1>
       <p className='mt-3'>Sleek, modern intuitive Trading Platform.</p>
       <p>Checkout our <a href="/Investment"style={{ textDecoration: "none", color: "#007bff" }}>Investment →</a> & <a href="/Profits"style={{ textDecoration: "none", color: "#007bff" }}>Profits →</a></p>
    </div>
  </div>
</div>
     );
}

export default Hero;