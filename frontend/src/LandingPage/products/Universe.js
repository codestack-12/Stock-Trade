import React from 'react'
function Universe() {
  return (
    <div className="container p-5 mb-3">
      <div className="row text-center ">
       <div className='mt-2 mb-3'>
         <h3>
          The Zerodha Universe
        </h3>
        <br/>
        <p className='textcolor-secondary'>
          Extend your trading and investment experience even further with our partner platforms
        </p>
       </div>
        <div className="col-4 p-3 mt-5">
          <img src="Media/Images/zerodhaFundhouse.png"style={{width:160 , height:50}} />
          <p>Thematic Investement Platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="Media/Images/sensibullLogo.svg"style={{width:120 , height:50}} />
            <p>Thematic Investement Platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="Media/Images/goldenpiLogo.png" style={{width:120 , height:50}} />
            <p>Thematic Investement Platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
           <img src="Media/Images/streakLogo.png" style={{width:100 , height:50}} />
            <p>Thematic Investement Platform</p>
          </div>
          <div className="col-4 p-3 mt-5" >
            <img src="Media/Images/smallcaseLogo.png" />
            <p>Thematic Investement Platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="Media/Images/dittoLogo.png" style={{width:100 , height:50}} />
            <p>Thematic Investement Platform</p>
          </div>
          <div className="p-3 ">
            <button className="p-1 btn btn-primary fs-5 mb-2  text-small "style={{width:"15%",margin:"0-auto"}}>Sign Up Now</button>
          </div>
        </div>
      </div>
  );
}

export default Universe;