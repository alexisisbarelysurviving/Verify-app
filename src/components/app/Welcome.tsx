import Image from "next/image";
import cola from "../../../public/images/cola.jpg";
import sonia from "../../../public/images/sonia.jpg";
import water from "../../../public/images/water.jpg";

export default function Welcome({ on, onStart }: { on: boolean; onStart: () => void }) {
  return (
    <section id="s2" className={`scr${on ? " on" : ""}`} aria-label="Welcome">
      <div className="bk" style={{ top: 40, left: -30, width: 150, height: 150, background: "#3DBE7E55" }} />
      <div className="bk" style={{ top: 120, right: -20, width: 110, height: 110, background: "#F2B70544" }} />
      <div className="pc" style={{ top: "11%", left: "50%", width: 270, height: 152, marginLeft: -135, transform: "rotate(3deg)" }}>
        <Image src={sonia} alt="Tomato mix tins and sachet" fill sizes="270px" priority />
      </div>
      <div className="pc" style={{ top: "24%", left: 22, width: 168, height: 168, transform: "rotate(-8deg)" }}>
        <Image src={cola} alt="A shrink-wrapped pack of cola bottles" fill sizes="170px" />
      </div>
      <div className="pc" style={{ top: "27%", right: 22, width: 156, height: 156, transform: "rotate(7deg)" }}>
        <Image src={water} alt="A pack of bottled water" fill sizes="160px" />
      </div>
      <div className="pn" />
      <div className="tx">
        <h2>Your next purchase is just a scan away.</h2>
        <button className="pill" onClick={onStart}>Start verifying →</button>
        <small>Built to fight fake products in Nigeria</small>
      </div>
    </section>
  );
}
