import React from 'react'
function Brokerage() {
    return (
        <div className='row  p-2 mt-2'>
            <div className='col-4 text-center'>
                <h3>Charges Explained</h3>
            </div>

<div className="container p-5">
    <div className="row p-5">

        {/* Left Column */}
        <div className="col-lg-6  col-md-12">

            <h3 className="fs-5">Securities/Commodities Transaction Tax</h3>
            <p className="mt-3 text-muted">
                Tax by the government when transacting on the exchanges.
                Charged as above on both buy and sell sides when trading
                equity delivery. Charged only on the selling side when
                trading intraday or on F&O.
            </p>

            <p className="mt-3 text-muted">
                When trading at Zerodha, STT/CTT can be a lot more than the
                brokerage we charge. It is important to keep a tab on these
                charges.
            </p>

            <h3 className="fs-5 mt-5">Transaction/Turnover Charges</h3>

            <p className="mt-3 text-muted">
                BSE has revised transaction charges for Group A, B, and other
                non-exclusive scrips (Groups E, F, FC, G, GC, W, T) at
                ₹375 per crore of turnover on a flat-rate basis effective
                December 1, 2022.
            </p>

            <p className="text-muted">
                BSE has revised transaction charges in XC, XD, XT, Z, and ZP
                groups to ₹10,000 per crore effective from 01.01.2016.
                (XC and XD groups have been merged into Group X from
                01.12.2017.)
            </p>

            <h3 className="fs-5 mt-5">Margin Trading Facility (MTF)</h3>

            <ul className="mt-3 text-muted">
                <li>
                    MTF Interest: 0.04% per day (₹40 per lakh) on the funded
                    amount. Interest is applied from T+1 day until the day
                    MTF stocks are sold.
                </li>
                <li>
                    MTF Brokerage: 0.3% or ₹20 per executed order,
                    whichever is lower.
                </li>
                <li>
                    MTF Pledge Charge: ₹15 + GST per pledge and unpledge
                    request per ISIN.
                </li>
            </ul>

        </div>

        {/* Right Column */}
        <div className="col-lg-6  col-md-12">

            <h3 className="fs-5">Securities/Commodities Transaction Tax</h3>
            <p className="mt-3 text-muted">
                Tax by the government when transacting on the exchanges.
                Charged as above on both buy and sell sides when trading
                equity delivery. Charged only on the selling side when
                trading intraday or on F&O.
            </p>

            <p className="mt-3 text-muted">
                When trading at Zerodha, STT/CTT can be a lot more than the
                brokerage we charge. It is important to keep a tab on these
                charges.
            </p>

            <h3 className="fs-5 mt-5">Transaction/Turnover Charges</h3>

            <p className="mt-3 text-muted">
                BSE has revised transaction charges for Group A, B, and other
                non-exclusive scrips (Groups E, F, FC, G, GC, W, T) at
                ₹375 per crore of turnover on a flat-rate basis effective
                December 1, 2022.
            </p>

            <p className="text-muted">
                BSE has revised transaction charges in XC, XD, XT, Z, and ZP
                groups to ₹10,000 per crore effective from 01.01.2016.
                (XC and XD groups have been merged into Group X from
                01.12.2017.)
            </p>

            <h3 className="fs-5 mt-5">Margin Trading Facility (MTF)</h3>

            <ul className="mt-3 text-muted">
                <li>
                    MTF Interest: 0.04% per day (₹40 per lakh) on the funded
                    amount. Interest is applied from T+1 day until the day
                    MTF stocks are sold.
                </li>
                <li>
                    MTF Brokerage: 0.3% or ₹20 per executed order,
                    whichever is lower.
                </li>
                <li>
                    MTF Pledge Charge: ₹15 + GST per pledge and unpledge
                    request per ISIN.
                </li>
            </ul>

        </div>

    </div>
</div>

            {/* <div className='row-between p-5 text-small'>
                <div className='col-6 p-5 text-12'>
                    <h3 className=' fs-5'>Securities/Commodities transaction tax</h3>
                    <p className='mt-3 text-muted '>
                        Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.
                    </p>
                    <p className='mt-3 text-muted '>
                        When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.
                    </p>

                    <h3 className=' fs-5'>
                        Transaction/Turnover Charges
                    </h3>
                    <p className='mt-3 text-muted '>
                       BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.
                    </p>
                    <p className='text-muted text-10'>
                        BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)
                    </p>


                    <h3 className=' fs-5'>Margin Trading Facility (MTF)</h3>
                    <p className='mt-3 text-muted text-12'>
                        <ul>
                            <li>MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
                            <li>TF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
                            <li>MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
                        </ul>
                    </p>
                </div>

                <div className='col-6 p-5 text-12'>
                    <h3 className=' fs-5'>Securities/Commodities transaction tax</h3>
                    <p className='mt-3 text-muted '>
                        Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.
                    </p>
                    <p className='mt-3 text-muted '>
                        When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.
                    </p>

                    <h3 className=' fs-5'>
                        Transaction/Turnover Charges
                    </h3>
                    <p className='mt-3 text-muted '>
                       BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.
                    </p>
                    <p className='text-muted text-10'>
                        BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)
                    </p>


                    <h3 className=' fs-5'>Margin Trading Facility (MTF)</h3>
                    <p className='mt-3 text-muted text-12'>
                        <ul>
                            <li>MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied from T+1 day until the day MTF stocks are sold.</li>
                            <li>TF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
                            <li>MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
                        </ul>
                    </p>
                </div> */}
            </div>



    );
}

export default Brokerage;