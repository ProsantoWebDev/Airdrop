import { useState } from "react";
import "./Airdrop.css";
import Lottie from "lottie-react";
import Congratulation from "../assets/Congratulation.json";
import Animation from "../assets/file.json";

const Airdrop = () => {
  const [instagramInput, setInstagramInput] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [isInstagramInputVisible, setIsInstagramInputVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);

  const handleInstagramButtonClick = () => {
    setIsInstagramInputVisible(true);
  };

  const handleInstagramInputChange = (e) => {
    setInstagramInput(e.target.value);
  };

  const handleWalletAddressChange = (e) => {
    setWalletAddress(e.target.value);
  };

  const handleAnimationComplete = () => {
    // Optional: Add any logic you want to run after animation completes
    console.log("Animation completed");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!instagramInput.trim()) {
      alert("Please enter your Instagram username");
      return;
    }

    if (!walletAddress.trim()) {
      alert("Please enter your wallet address");
      return;
    }

    // Here you would typically send the data to your backend
    console.log("Airdrop submission:", {
      instagram: instagramInput,
      walletAddress: walletAddress,
    });

    setIsSubmitted(true);
    setShowAnimation(true);

    // Hide animation after 5 seconds and reset form
    setTimeout(() => {
      setShowAnimation(false);
      setIsSubmitted(false);
      setInstagramInput("");
      setWalletAddress("");
      setIsInstagramInputVisible(false);
    }, 5000);
  };

  const handleInstagramRedirect = () => {
    // Redirect to Instagram
    window.open("https://x.com/Airdrops0637/", "_blank");
  };

  return (
    <section
      id="airdrop"
      className="airdrop-container"
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: showAnimation ? "transparent" : "#f0f0f0",
        transition: "background-color 0.3s ease",
      }}
    >
      {/* Lottie Animation Background */}
      {showAnimation && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
          }}
        >
          <Lottie
            animationData={Congratulation}
            loop={true}
            autoplay={true}
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      )}

      <div
        className="airdrop-form-wrapper"
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <h2 className="airdrop-title">🎁 Airdrop Registration</h2>
        <p className="airdrop-description">
          Complete the steps below to participate in our airdrop
        </p>

        {!isSubmitted && (
          <form onSubmit={handleSubmit} className="airdrop-form">
            {/* Instagram Input Section */}
            <div className="form-section">
              <label className="form-label">Step 1: Twitter Verification</label>
              <div className="instagram-section">
                {!isInstagramInputVisible ? (
                  <div className="button-group">
                    <button
                      type="button"
                      className="instagram-button"
                      onClick={handleInstagramRedirect}
                    >
                      Follow us on Twitter
                    </button>
                    <button
                      type="button"
                      className="transform-button"
                      onClick={handleInstagramButtonClick}
                    >
                      I've followed - Enter username
                    </button>
                  </div>
                ) : (
                  <div className="input-group">
                    <input
                      type="text"
                      placeholder="Enter your Instagram username"
                      value={instagramInput}
                      onChange={handleInstagramInputChange}
                      className="instagram-input"
                    />
                    <button
                      type="button"
                      className="back-button"
                      onClick={() => setIsInstagramInputVisible(false)}
                    >
                      Back
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Wallet Address Input */}
            <div className="form-section">
              <label className="form-label">Step 2: Wallet Address</label>
              <input
                type="text"
                placeholder="Enter your wallet address (0x...)"
                value={walletAddress}
                onChange={handleWalletAddressChange}
                className="wallet-input"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="submit-button"
              disabled={!instagramInput || !walletAddress}
            >
              {isSubmitted ? "✅ Success! Airdrop Registered" : "Claim Airdrop"}
            </button>
          </form>
        )}

        {isSubmitted && (
          <div className="success-message">
            <Lottie
              animationData={Animation}
              loop={false}
              autoplay={true}
              onComplete={handleAnimationComplete}
              className="lottie-animation"
              style={{ width: "100%", height: "auto" }}
              aria-label="Congratulations animation"
            />
            <p>🎉 Congratulations! Your airdrop has been registered.</p>
            <p>We'll verify your Twitter follow and distribute tokens soon!</p>
            {showAnimation && (
              <div
                style={{ marginTop: "20px", fontSize: "16px", color: "#666" }}
              >
                Animation background will disappear in 5 seconds...
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Airdrop;
