import "./Scroll.css";
import Bitcoin from "../assets/Bitcoin.png";
import Blockchain from "../assets/Blockchain.png";
import Bybit from "../assets/bybit.png";
import Coinbase from "../assets/coinbae.png";
import Metamask from "../assets/metamask.png";
import Truest from "../assets/truest.png";
import Bitfinex from "../assets/bitfinex.png";
import Bitget from "../assets/bitget.png";
function Scroll() {
  return (
    <div className="wrapper">
      <div className="item item1">
        <img className="object-cover" src={Bitcoin} alt="all" />
      </div>
      <div className="item item2">
        <img className="object-cover" src={Bybit} alt="all" />
      </div>
      <div className="item item3">
        <img className="object-cover" src={Coinbase} alt="all" />
      </div>
      <div className="item item4">
        <img className="object-cover" src={Metamask} alt="all" />
      </div>
      <div className="item item5">
        <img className="object-cover" src={Blockchain} alt="all" />
      </div>
      <div className="item item6">
        <img className="object-cover" src={Truest} alt="all" />
      </div>
      <div className="item item7">
        <img className="object-cover" src={Bitget} alt="all" />
      </div>
      <div className="item item8">
        <img className="object-cover" src={Bitfinex} alt="all" />
      </div>
    </div>
  );
}

export default Scroll;
