import { useRef, useEffect, useState } from "react";
import { useLottie, useLottieInteractivity } from "lottie-react";
import animationData from "./main.json";

const style = {
  height: 800,
  width: 1000,
  border: "1px solid green",
  position: "relative",
};

const options = {
  animationData: animationData,
  autoplay: false,
  loop: false,
};

function Lottie() {
  const lottieObj = useLottie(options, style);
  const videoRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Handle animation complete event
  useEffect(() => {
    const handleComplete = () => {
      setAnimationComplete(true);
      setShowVideo(true);
    };

    lottieObj.animation?.addEventListener("complete", handleComplete);

    return () => {
      lottieObj.animation?.removeEventListener("complete", handleComplete);
    };
  }, [lottieObj.animation]);

  // Handle video playback
  useEffect(() => {
    if (showVideo && videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Video play failed:", error);
      });
    }
  }, [showVideo]);

  const Animation = useLottieInteractivity({
    lottieObj,
    mode: "scroll",
    actions: [
      {
        visibility: [0, 0.4],
        type: "play",
        frames: [0, lottieObj.animation?.getDuration(true) || 0],
      },
    ],
  });

  return (
    <div style={style}>
      {/* Lottie Animation */}
      {Animation}

      {/* Background Image (shown when animation is not complete) */}
      {!animationComplete && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: 'url("./background-image.jpg")', // Replace with your background image path
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: -1,
          }}
        />
      )}

      {/* Video (shown and loops when animation completes) */}
      {showVideo && (
        <video
          ref={videoRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: -1,
          }}
          loop
          muted
          playsInline
        >
          <source src="./main.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}

export default Lottie;
