// 
import React from "react";

function Stats() {
return ( <div className="container py-5 mt-5"> 
         <div className="row align-items-center py-5" style={{backgroundColor: '#f8f9fa', borderRadius: '10px'}}> 
            <div className="col-md-6">
                <h1 className="mb-5 fs-1">Our Ecosystem</h1>

      <h2 className="mt-3">Welcome to Our Ecosystem</h2>
      <p className="text-muted">
        Our ecosystem is designed to provide a seamless experience for our
        users. We offer a wide range of services and products that cater to
        the needs of our diverse user base.
      </p>

      <h2>Our Services</h2>
      <p className="text-muted">
        We offer a variety of services including investment opportunities,
        educational resources, and community engagement. Our platform is
        built to empower users to make informed decisions and achieve their
        financial goals.
      </p>

      <h2>Our Stats</h2>
      <p className="text-muted">
        <strong>10,000+</strong> Active Users
      </p>
      <p className="text-muted">
        <strong>500+</strong> Partners
      </p>
      <p className="text-muted">
        <strong>24/7</strong> Support
      </p>
    </div>

    <div className="col-md-6 text-center">
      <img
        src="Media/images/ecosystem.png"
        alt="Ecosystem"
        className="img-fluid"
      />

      <div className="d-flex justify-content-center gap-4 mt-4">
        <a href="/explore"style={{ textDecoration: "none", color: "#007bff" }}> Explore Our Ecosystem → </a>

        <a href="/learn-more"style={{ textDecoration: "none", color: "#007bff" }}>Learn More →</a>
      </div>
    </div>
  </div>
</div>


);
}

export default Stats;
