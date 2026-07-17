import React from 'react'
function Pricing() {
    return ( 
        <div className="container mt-5">
            <div className='row'>
                <div className='col-4'>
                    <h1>Unbeatable Pricing</h1>
                    <p>$9.99/month</p>
                    <a href="/learn-more"style={{ textDecoration: "none", color: "#007bff" }}>Learn More →</a>
                </div>
                <div className='col-4'>
                </div>
                <div className='col-4'>
                     <div className='row'>
                        <div className='col-6 border'>
                            <h1>$0</h1>
                            <p>Free Plan</p>
                        </div>

                        <div className='col-6 border'>
                            <h1>$9.99</h1>
                            <p>Basic Plan</p>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      
     );
}

export default Pricing;