import React from 'react'
function Hero() {
    return ( 
        <div className='row text-center p-2 mt-5'>
            <h1>Charges</h1>
            <h3 className='mt-3 text-muted fs-4'>
                List of all charges and taxes
            </h3>
            <div className='row p-5 mt-5 text-center '>
                <div className='col-4 p-5'>
                    <img src="Media/Images/pricingEquity.svg"/>
                    <h2 className=' fs-4'>Free equity delivery</h2>
                    <h5 className='mt-3 text-muted '>
                All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.
            </h5>
                </div>
                <div className='col-4 p-5'>
                    <img src="Media/Images/intradayTrades.svg"/>
                    <h2 className=' fs-4'>Intraday and F&O trades</h2>
                    <h5 className='mt-3 text-muted text-small'>
                Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.
            </h5>
                </div>
                <div className='col-4 p-5'>
                    <img src="Media/Images/pricingMF.svg"/>
                    <h2 className=' fs-4'>Free direct MF</h2>
                    <h5 className='mt-3 text-muted '>
                All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.
            </h5>
                </div>
            </div>
        </div>
     );
}

export default Hero;