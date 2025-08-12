import React from 'react';

function Hero() {
  return (
    <>
      <div className="container p-10 mt-5">
        <div className="row text-center">
          <img
            src="media/images/homeHero.png"
            alt="Home hero"
            className="mb-5 mt-4"
            style={{
              width: "65%",
              display: "block",     
              margin: "0 auto"     
            }}
          />

          <h2 className="pt-30">Invest in everything</h2>
          <p>
            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
          </p>

          <button
            className="btn btn-primary mt-1 ps-10 mb-5"
            style={{
              width: "10%",
              borderRadius: "3px",
              margin:"0 auto"
            }}
          >
            Signup Now
          </button>
        </div>
      </div>
    </>
  );
}

export default Hero;
