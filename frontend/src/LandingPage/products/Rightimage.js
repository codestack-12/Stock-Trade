import React from 'react'
function Rightimage(
    {imageURL,
    productName,
    productDescription,
    learnMore,
}
) {
    return (
        <div className="container border-top">
            <div className='row'>
                <div className='col-6 p-5'>
                    <div className='mt-5 text-center p-5'>
                        <h2 className='text-small'>{productName}</h2>
                    </div>
                    <p>{productDescription}</p>
                    <div className='mt-2'>
                        <a href={learnMore} style={{ marginLeft: "50px", textDecoration: "none" }}>Learn More → </a>
                    </div>
                </div>
                <div className='col-6 '>
                    <img src={imageURL}/>
                </div>
            </div>
        </div>

    );
}

export default Rightimage;