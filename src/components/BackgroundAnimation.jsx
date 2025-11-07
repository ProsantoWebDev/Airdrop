import { useState, useRef } from "react";
import Lottie from "lottie-react";
import animationData from "./main.json";
import videoSource from "../assets/second.mp4";
import Header from "./Header";
import "./backgroundAnimation.css";

const Main = () => {
  const [animationFinished, setAnimationFinished] = useState(false);
  const videoRef = useRef(null);

  const handleAnimationComplete = () => {
    setAnimationFinished(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  return (
    <main
      id="Home" // Fixed: removed the # prefix
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 🔹 Background Animation */}
      {!animationFinished && (
        <div className="absolute inset-0 flex items-center justify-center -z-10 bg-black">
          {" "}
          {/* Added bg-black as fallback */}
          <Lottie
            animationData={animationData}
            loop={false}
            autoplay
            onComplete={handleAnimationComplete}
            className="w-full h-full object-cover min-w-[800px]" // Improved responsiveness
            style={{
              maxWidth: "none", // Remove any max-width constraints
              transform: "scale(1)", // Slight scale to prevent edges on some screens
            }}
            aria-label="Background animation"
            rendererSettings={{
              preserveAspectRatio: "xMidYMid slice", // Ensures full coverage
            }}
          />
        </div>
      )}

      {/* 🔹 Background Video (starts after animation) */}
      {animationFinished && (
        <div className="absolute inset-0 -z-10 bg-black">
          {" "}
          {/* Wrapper for better control */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline // Added for better mobile support
            className="w-full h-full object-cover"
          >
            <source src={videoSource} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {/* 🔹 Foreground Content */}
      <div className="relative z-10 h-full w-full">
        <Header />
        <div className="w-full max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 text-white flex flex-col justify-center items-center text-center space-y-4 sm:space-y-6 lg:space-y-7">
          <div className="w-full max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl capitalize font-semibold leading-tight sm:leading-snug lg:leading-24">
              Claim your airdrop here
            </h1>
            <p className="font-thin lowercase text-lg sm:text-xl lg:text-2xl mt-3 sm:mt-4 lg:mt-6">
              Get your airdrop here
            </p>
          </div>
          <a
            href="#airdrop"
            className="font-bold text-lg sm:text-xl lg:text-2xl text-gray-100 bg-btn-500 hover:bg-btn-600 transition-all duration-300 inline-block w-full max-w-xs sm:max-w-sm mx-auto px-4 sm:px-6 py-3 sm:py-4 rounded-sm transform hover:scale-105 focus:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
          >
            Claim
          </a>
        </div>
      </div>
    </main>
  );
};

export default Main;
