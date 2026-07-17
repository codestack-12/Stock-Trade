import React from "react"
function Hero() {
    return ( 
        <section className="container-fluid p-5" id="SupportHero">
            <div className="mt-1" id="SupportWrapper">
                <h1>Support Portal</h1>
            <button className="btn btn-primary " style={{width:"12%",height:"40px"}}>My Ticket</button>
           
        </div>
         <div className="row mt-4  mb-3" id="Getme">
                <input style={{height:"50px", border: "1px solid white", outline: "none"}} placeholder=" Eg. How can i activate My account" />
            </div>
        
            
        </section>
     );
}

export default Hero;