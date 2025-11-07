import Airdrop from "./components/Airdrop";
import BackgroundAnimation from "./components/BackgroundAnimation";
import ContactUs from "./components/Contact";
import Reviews from "./components/Reviews";
import Scroll from "./components/Scroll";

function App() {
  return (
    <>
      <BackgroundAnimation />
      <Scroll />
      <Airdrop />
      <Reviews />
      <ContactUs />
    </>
  );
}

export default App;
