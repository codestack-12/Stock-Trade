import React from 'react'
import { Link } from 'react-router-dom';
function Team() {
    return ( 
        <div className="container">
            <div className="row text-center  fs-1">
                <h1 className='text-center fs-2'>
                    People behind Zerodha
                </h1>
            </div>

            
            <div className="row p-5 text-muted" style={{fontSize: '1em', lineHeight: '1.5em'}}>
                <div className=" col-6  p-5 text-center">
                    <img src="./Media/Images/nithinKamath.jpg" alt="Nithin Kamath" className='img-fluid rounded-circle margin-auto' style={{width: '300px', height: '300px'}}/>
                    <h3 className='mt-3 fs-5'>Nithin Kamath</h3>
                    <h1 className='fs-6'>Founder & CEO</h1>
                </div>
                <div className="col-6 p-5 text-decoration-none">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry..</p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p><br/>
                    <p>Playing basketball is his zen.</p> 
                    <p>Connect on  <a href="/homepage"style={{ textDecoration: "none", color: "#007bff" }}>Homepage</a> / 
                    <a href="/tradingqna" style={{ textDecoration: "none", color: "#007bff" }}>TradingQnA</a>  / 
                    <a href="/twitter" style={{ textDecoration: "none", color: "#007bff" }}>Twitter</a></p>               
                    </div>
                </div>
            </div>
     );
}

export default Team;