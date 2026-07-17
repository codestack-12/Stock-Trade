import React from "react";

function Footer() {
  return (
    <footer
      className="bg-light py-5"
      style={{ borderTop: "1px solid #dee2e6", width: "100%" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <img
              src="/Media/images/logo (1).svg"
              alt="Logo"
              style={{ width: "25%", height: "auto" }}
            />
          </div>

          <div className="col-md-8">
            <div className="row">
              <div className="col-md-4 mb-4">
                <h2 className="fs-5">Company</h2>
                <ul className="list-unstyled">
                  <li>About</li>
                  <li>Philosophy</li>
                  <li>Press & media</li>
                  <li>Careers</li>
                  <li>Zerodha Cares (CSR)</li>
                  <li>Zerodha.tech</li>
                  <li>Open source</li>
                  <li>Referral program</li>
                </ul>
              </div>

              <div className="col-md-4 mb-4">
                <h2 className="fs-5">Support</h2>
                <ul className="list-unstyled">
                  <li>Contact us</li>
                  <li>Support portal</li>
                  <li>How to file a complaint?</li>
                  <li>Status of your complaints</li>
                  <li>Bulletin</li>
                  <li>Circular</li>
                  <li>Z-Connect blog</li>
                  <li>Downloads</li>
                </ul>
              </div>

              <div className="col-md-4 mb-4">
                <h2 className="fs-5">Account</h2>
                <ul className="list-unstyled">
                  <li>Open demat account</li>
                  <li>Minor demat account</li>
                  <li>NRI demat account</li>
                  <li>HUF demat account</li>
                  <li>Commodity</li>
                  <li>Dematerialisation</li>
                  <li>Fund transfer</li>
                  <li>MTF</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-4" style={{ fontSize: "14px" }}>
          <div className="col-12">
            <p className="text-muted">
              Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI
              Registration no.: INZ000031633. CDSL/NSDL: Depository services
              through Zerodha Broking Ltd. – SEBI Registration no.:
              IN-DP-431-2019. Registered Address: Zerodha Broking Ltd.,
              #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public
              School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka,
              India.
              <br />
              <br />
              For any complaints pertaining to securities broking please write
              to complaints@zerodha.com, for DP related complaints write to
              dp@zerodha.com. Please ensure you carefully read the Risk
              Disclosure Document as prescribed by SEBI.
              <br />
              <br />
              Procedure to file a complaint on SEBI SCORES: Register on SCORES
              portal. Mandatory details for filing complaints on SCORES: Name,
              PAN, Address, Mobile Number, E-mail ID.
              <br />
              <br />
              Investments in securities market are subject to market risks; read
              all the related documents carefully before investing.
              <br />
              <br />
              Attention investors:
              <br />
              1) Stock brokers can accept securities as margins from clients
              only by way of pledge in the depository system.
              <br />
              2) Update your e-mail and phone number with your stock broker or
              depository participant.
              <br />
              3) Check your securities, MF, and bonds in the consolidated
              account statement issued by NSDL/CDSL every month.
              <br />
              <br />
              Prevent unauthorised transactions in your account. Update your
              mobile numbers and email IDs with your stock brokers/depository
              participants. Receive information of your transactions directly
              from Exchange/Depositories on your mobile/email at the end of the
              day.
              <br />
              <br />
              Issued in the interest of investors. KYC is a one-time exercise
              while dealing in securities markets.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
// import React from 'react'
// function Footer() {
//     return ( 
        
//         <div className="container py-5 bg-light  style={{borderTop: '1px solid #dee2e6', width: '100%'}}>
//           <div className="row">
//             <div className="col-4">
//                 <img src="Media/images/logo (1).svg" alt="Logo" style={{ width: '25%', height: 'auto' }} />
//             </div>
//             <div className="col-8">
//                 <div className="row">
//                  <div className="col">
//                 <h2 className="fs-5">Company</h2>
//                 <p>
//                     <ul>
//                         <li>About</li>
//                         <li>Philosophy</li>
//                         <li>Press & media</li>
//                         <li>Careers</li>
//                         <li>Zerodha Cares (CSR)</li>
//                         <li>Zerodha.tech</li>
//                         <li>Open source</li>
//                         <li>Referral program</li>
//                     </ul>
//                 </p>
//             </div>
//             <div className="col">
//                 <h2 className="fs-5">Support</h2>
//                 <p>
//                     <ul>
//                         <li>Contact us</li>
//                         <li>Support portal</li>
//                         <li>How to file a complaint?</li>
//                         <li>Status of your complaints</li>
//                         <li>Bulletin</li>
//                         <li>Circular</li>
//                         <li>Z-Connect blog</li>
//                         <li>Downloads</li>
//                     </ul>
//                 </p>
//             </div>
//             <div className="col">
//                 <h2 className="fs-5">Account</h2>
//                 <p>
//                     <ul>
//                         <li>Open demat account</li>
//                         <li>Minor demat account</li>
//                         <li>NRI demat account</li>
//                         <li>HUF demat account</li>
//                         <li>Commodity</li>
//                         <li>Dematerialisation</li>
//                         <li>Fund transfer</li>
//                         <li>MTF</li>
//                     </ul>
//                 </p>
//             </div>
//             </div>
//            </div>

//            <div className="row mt-4" style={{fontSize: '14px'}}>
//             <div className="col-12">
//            <p className='text-muted fs-8'> Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
// Procedure to file a complaint on SEBI SCORES: Register on SCORES portal.
// <br/> Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances
// Smart Online Dispute Resolution | Grievances Redressal Mechanism
// Investments in securities market are subject to market risks; read all the related documents carefully before investing.
// Attention investors: <br/>
// 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
// India's largest broker based on networth as per NSE. NSE broker factsheet
// "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. <br/><br/>Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.
// Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. <br/><br/>These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).</p>
//          </div>
//         </div>
//         </div>


//         </div>

//      );
// }

// export default Footer;