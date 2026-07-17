import React from 'react'
function Hero() {
    return ( 
        // <div className = "container p-5">
        //     <div ClassName = "row text-center"style={{marginRight: '0 auto', marginLeft: '0 auto', alignItems: 'center'}}>
        //         <img src="Media/images/homeHero.png" alt="Hero Image" ClassName= "mb-5" height="100%" width="120%" style={{marginRight: '0 auto', marginLeft: '0 auto', justifyContent: 'center'}} />
        //         <h1 className='mt-5'>Invest In Everything</h1>
        //         <p>Discover the power of investing with our platform designed for everyone.</p>
        //         <button className="btn btn-primary">SignUp Now</button>

        //     </div>
        // </div>
<div className="container py-5">
  <div className="row text-center justify-content-center align-items-center">
    <div className="col-12 d-flex flex-column align-items-center">
      <img src="Media/images/homeHero.png"alt="Hero Image"className="img-fluid mb-5 " style={{
          width: "100%",
          maxWidth: "1500px",
          height: "100%",
          display: "block",
          margin: "0 auto",
        }}/>
      <h1 className="mt-2">Invest In Everything</h1>
       <p>Discover the power of investing with our platform designed for everyone.</p>
    <button className="btn btn-primary">SignUp Now</button>
    </div>
  </div>
</div>
     );
}

export default Hero;
