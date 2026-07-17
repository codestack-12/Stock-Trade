import React from 'react'
function LeftImage(
    { imageURL,
        productName,
        productDescription,
        learnMore,
        tryDemo,
        appStore,
        playStore,
    }

) {
    return (
        <div className="container p-5 border-top">
            <div className='row'>
                <div className='col-5 p-5'>
                    <img src={imageURL} />
                </div>
                <div className='col-2'></div>
                <div className='col-5 p-5 '>
                    <div className='mb-3'>
                        <h2 className='text-small'>{productName}</h2>
                    </div>
                    <p>{productDescription}</p>
                    <div className='mt-2'>
                        <a href={tryDemo}style={{ textDecoration:"none"}}> Try Demo →</a>
                        <a href={learnMore} style={{marginLeft:"50px", textDecoration:"none"}}>Learn More → </a>
                    </div>
                    <div className='mt-3'>
                        <a href={playStore}><img src="/Media/Images/googlePlayBadge.svg"/></a>
                        <a href={appStore}><img src="/Media/Images/appstoreBadge.svg"/></a>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default LeftImage;