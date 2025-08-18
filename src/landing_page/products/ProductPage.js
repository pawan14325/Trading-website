import React from 'react';
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';
function ProductPage() {
  return (<>
    <Hero />
    <LeftSection image={'media/images/kite.png'} link1={"Try Now   "} link2={"Demo"} title={"Kite"} description={"Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."} />


    <RightSection image={'media/images/console.png'} link={"Learn More"} title={"Console"} description={"The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."} />
    <LeftSection image={'media/images/coin.png'} link1={"Coin   "} link2={"Demo"} title={"Coin"} description={"Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."} />


    <RightSection image={'media/images/kite.png'} link={"Learn More"} title={"Kite connect API"} description={"Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."} />
    <LeftSection image={'media/images/varsity.png'} link1={"Coin   "} link2={"Demo"} title={"Varsity mobile"} description={"An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."} />

    <Universe/>
  </>);
}

export default ProductPage;