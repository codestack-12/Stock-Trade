import React from 'react'
function Awards() {
    return ( 
        <div className="container py-5 mt-5" style={{backgroundColor: '#f8f9fa', borderRadius: '10px'}}>
            <div className='row'>
                <div className="col-6">
                    <img src="Media/images/largestBroker.svg"  />
                </div>
                <div className="col-6 ">
                    <h1 className='mt-5'>Largest Broker</h1>
                    <p>We are the largest broker in the world, with over 10 million clients and a presence in over 100 countries.</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li>Over 10 million clients</li>
                                <li>Presence in over 100 countries</li>
                                <li>Trusted by investors worldwide</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li>Over 10 million clients</li>
                                <li>Presence in over 100 countries</li>
                                <li>Trusted by investors worldwide</li>
                            </ul>
                        </div>
                        <img src="Media/images/pressLogos.png" className='mt-5' />
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Awards;