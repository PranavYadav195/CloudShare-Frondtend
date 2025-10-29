import React, { useEffect } from "react";
import { assets } from "../assets/assets";
import { features } from "../assets/assets";
import Hero from "../components/Landing/Hero";
import Features from "../components/Landing/Features";
import Pricing from "../components/Landing/Pricing";
import Testimonial from "../components/Landing/Testimonial";
import Cta from "../components/Landing/Cta";
import Footer from "../components/Landing/Footer";
import { useClerk, useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
function Landing() {
  const{openSignIn, openSignUp}=useClerk();
  const {isSignedIn}=useUser();
  const navigate=useNavigate();
  useEffect(()=>{
      if(isSignedIn){
        navigate('/dashboard')
      }
  },[isSignedIn,navigate])
  return (
    <>
      <div className="landing-page bg-gradient-to-b from-gray-50 to-gray-100">
        {/* Hero Section*/}
          <Hero openSignIn={openSignIn} openSignUp={openSignUp} />
        {/* feature Section*/}
        <Features features={features } />

        {/* pricing Section*/}
        <Pricing />

        {/* testimonail Section*/}
        <Testimonial />

        {/* Cta  Section*/}
        <Cta />
        {/* footer Section*/}
        <Footer />
      </div>
    </>
  );
}

export default Landing;
