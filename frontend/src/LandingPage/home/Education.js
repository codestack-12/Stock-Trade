import React from 'react'
function Education() {
    return ( 
        <div className="container mt-5">
            <div className='row'>
                <div className='col-6'>
                    <img src="/Media/Images/education.svg" alt="Education" className='img-fluid' />
                </div>
                <div className='col-6'>
                    <h1 className="mb-3 " >Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                <a href="/varsity"style={{ textDecoration: "none", color: "#007bff" }}>varsity →</a>
                <br/> <br/>

                <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                <a href="/TradingQ&A"style={{ textDecoration: "none", color: "#007bff" }}>TradingQ&A  →</a>

                </div>
            </div>
        </div>
     );
}

export default Education;