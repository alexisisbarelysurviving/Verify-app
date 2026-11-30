import Image from "next/image";
import Link from "next/link";
import "./landing.css";
import CountUp from "@/components/anim/CountUp";
import Reveal from "@/components/anim/Reveal";
import HeroPhone from "@/components/HeroPhone";
import { Alert, Bars, Check, People, Pill, Scan } from "@/components/Icons";
import MiniPhone from "@/components/MiniPhone";
import Nav from "@/components/Nav";
import basket from "../../public/images/basket.jpg";
import cola from "../../public/images/cola.jpg";
import sonia from "../../public/images/sonia.jpg";
import water from "../../public/images/water.jpg";

const ticker: { label: string; img?: typeof cola }[] = [
  { label: "Drinks", img: cola },
  { label: "Medicines" },
  { label: "Tinned food", img: sonia },
  { label: "Cosmetics" },
  { label: "Bottled water", img: water },
  { label: "Phone chargers" },
  { label: "Groceries", img: basket },
  { label: "Spare parts" },
  { label: "Supplements" },
  { label: "Skin creams" },
];

const stats = [
  { n: 50, suf: "%+", label: "of counterfeits NAFDAC seizes are cosmetics, food and drinks", src: "NAFDAC, 2026, by volume seized", icon: <Bars />, tone: "a" },
  { n: 97, suf: "%", label: "of Nigerian Gen Z respondents bought a fake product in the past year", src: "INTA survey, 2018", icon: <People />, tone: "b" },
  { n: 15, suf: "%", label: "of medicines are fake or substandard, says NAFDAC. Pharmacists' groups say over 50%", src: "The figure is disputed", icon: <Pill />, tone: "c" },
  { n: 500000, suf: "", label: "people may die each year from fake medicines in sub-Saharan Africa", src: "UNODC estimate", icon: <Alert />, tone: "d" },
] as const;

export default function Home() {
  return (
    <div className="l-page">
      <Nav />
      <div className="l-shell">
        {/* hero */}
        <section className="l-hero">
          <span className="l-tag l-fu">Scan · Check · Report</span>
          <h1 className="l-h1">
            <span className="l-w"><span style={{ ["--d" as string]: "100ms" }}>Buy</span></span>{" "}
            <span className="l-w"><em style={{ ["--d" as string]: "260ms" }}>original.</em></span>
          </h1>
          <p className="l-sub l-fu" style={{ ["--d" as string]: "480ms" }}>
            Verify checks a product&rsquo;s NAFDAC number in seconds, shows who made it, and tells you where fakes have been reported.
          </p>
          <div className="l-cta l-fu" style={{ ["--d" as string]: "650ms" }}>
            <Link className="l-btn" href="/app">Open the app <span className="ar">→</span></Link>
            <a className="l-btn alt" href="#features">See what it does</a>
          </div>

          <div className="l-stage">
            <div className="l-arc" />
            <div className="l-chip y l-pos-a" style={{ ["--dl" as string]: "0s" }}>
              <Scan />
              <b>A1-8506</b>
              <small>NAFDAC number, checked in seconds</small>
            </div>
            <div className="l-chip w photo l-pos-b" style={{ ["--dl" as string]: "-2s" }}>
              <Image src={sonia} alt="Tomato mix tins and sachet" sizes="200px" />
              <span>Scan the pack, check the number</span>
            </div>
            <div className="l-chip c l-pos-c" style={{ ["--dl" as string]: "-4s" }}>
              <b>50%+</b>
              <small>of seized fakes are cosmetics, food and drinks (NAFDAC, 2026)</small>
            </div>
            <div className="l-chip w l-pos-d" style={{ ["--dl" as string]: "-1s" }}>
              <div className="l-thumb"><Image src={water} alt="Bottled water pack" fill sizes="62px" style={{ objectFit: "cover" }} /></div>
              <div style={{ textAlign: "left" }}>
                <b style={{ fontSize: 16 }}>Share what you find</b>
                <span className="l-mini">Report a fake</span>
              </div>
            </div>
            <HeroPhone />
          </div>
        </section>

        {/* ticker */}
        <div className="l-marq" aria-label="Things you can check">
          <div className="l-marq-track">
            {[0, 1].map((k) => (
              <div className="l-mlist" key={k} aria-hidden={k === 1}>
                {ticker.map((t) => (
                  <span className="l-mi" key={t.label}>
                    {t.img && <span className="l-mt"><Image src={t.img} alt="" fill sizes="58px" /></span>}
                    {t.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* features */}
        <section id="features">
          <Reveal className="l-head">
            <span className="l-tag">What Verify does</span>
            <h2>Everything you need before you pay</h2>
            <p>Check the product, know the seller, and warn the next buyer.</p>
          </Reveal>

          <Reveal className="l-panel mint">
            <div className="l-pt">
              <span className="l-tag" style={{ background: "#fff" }}>Scan &amp; check</span>
              <h3>Check any pack in seconds</h3>
              <p>Point the camera at a barcode, or type the NAFDAC number printed on the pack, like A1-8506.</p>
              <ul className="l-list">
                <li><Check /> Works with your phone&rsquo;s camera</li>
                <li><Check /> Clear answer: Registered, Expired or Not found</li>
                <li><Check /> Flags numbers in the wrong format</li>
              </ul>
              <Link className="l-btn" href="/app">Open the app <span className="ar">→</span></Link>
            </div>
            <div className="l-pv">
              <MiniPhone>
                <div className="l-tabs"><span className="on">Check</span><span>Sellers</span><span>Report</span></div>
                <div className="l-h">Is it original?</div>
                <div className="l-field"><div className="l-lab">NAFDAC number</div><div className="l-in">A1-8506</div><div className="l-pbtn">Check this code</div></div>
                <div className="l-result"><h4>Registered</h4><div>Paracetamol 500mg Tablets</div><small>Check the seal, spelling and print quality too.</small></div>
                <div className="l-result warn" style={{ marginTop: 9 }}><h4>Registered, but expired</h4><small>Don&rsquo;t buy it.</small></div>
              </MiniPhone>
              <div className="l-photo"><Image src={cola} alt="A pack of cola bottles" sizes="190px" /></div>
            </div>
          </Reveal>

          <Reveal className="l-panel butter flip">
            <div className="l-pt">
              <span className="l-tag" style={{ background: "#fff" }}>Full details</span>
              <h3>Know exactly what you&rsquo;re buying</h3>
              <p>A pop-up opens as soon as a product is verified, with everything on one screen.</p>
              <ul className="l-list">
                <li><Check /> Category, source and barcode number</li>
                <li><Check /> Manufacturer, address, phone and email</li>
                <li><Check /> Dates approved and expiry</li>
                <li><Check /> Ingredients and allergens</li>
              </ul>
            </div>
            <div className="l-pv">
              <div className="l-card">
                <span className="l-badge">Registered</span>
                <h4 style={{ marginTop: 8 }}>Paracetamol 500mg Tablets</h4>
                <div className="m" style={{ marginBottom: 6 }}>Sample data</div>
                <div className="l-row"><span>Category</span><b>Drug, over the counter</b></div>
                <div className="l-row"><span>Manufacturer</span><b>Greenleaf Pharma Ltd</b></div>
                <div className="l-row"><span>Address</span><b>12 Industrial Avenue, Ikeja</b></div>
                <div className="l-row"><span>Approved</span><b>14 Mar 2022</b></div>
                <div className="l-row"><span>Expires</span><b>13 Mar 2027</b></div>
                <div className="l-row"><span>Allergens</span><b>None declared</b></div>
              </div>
              <div className="l-photo r"><Image src={sonia} alt="Tomato mix tins and sachet" sizes="170px" /></div>
            </div>
          </Reveal>

          <Reveal className="l-panel peach">
            <div className="l-pt">
              <span className="l-tag" style={{ background: "#fff" }}>Sellers</span>
              <h3>Know who you&rsquo;re buying from</h3>
              <p>Search sellers, see who is verified, and tap a business to get directions in Google Maps.</p>
              <ul className="l-list">
                <li><Check /> Verified and Not verified badges</li>
                <li><Check /> Search and a Verified only filter</li>
                <li><Check /> One tap to directions</li>
              </ul>
            </div>
            <div className="l-pv">
              <div className="l-stack">
                <div className="l-card"><div className="l-row" style={{ paddingTop: 0 }}><b style={{ textAlign: "left" }}>Adaeze Pharmacy</b><span className="l-badge">Verified</span></div><div className="m">Yaba, Lagos · Pharmacy</div><div className="l-mini" style={{ marginTop: 12 }}>Get directions in Google Maps</div></div>
                <div className="l-card"><div className="l-row" style={{ paddingTop: 0 }}><b style={{ textAlign: "left" }}>Computer Village Stall C14</b><span className="l-badge no">Not verified</span></div><div className="m">Ikeja, Lagos · Phones and chargers</div></div>
              </div>
            </div>
          </Reveal>

          <Reveal className="l-panel leaf flip" id="community">
            <div className="l-pt">
              <span className="l-tag" style={{ background: "#fff" }}>Community</span>
              <h3>Fakes are easier to avoid when people talk</h3>
              <p>Every report lists the business and its address. Reply to add what you know, and like the comments that help.</p>
              <ul className="l-list">
                <li><Check /> Report with the full address of the place</li>
                <li><Check /> Sort by most recent or oldest</li>
                <li><Check /> Replies and likes on every report</li>
              </ul>
            </div>
            <div className="l-pv">
              <div className="l-stack">
                <div className="l-card">
                  <div className="l-row" style={{ paddingTop: 0 }}><b style={{ textAlign: "left" }}>Phone charger</b><span className="m">20 Nov 2026</span></div>
                  <div className="m">Business: Stall C14 · Computer Village, Ikeja, Lagos</div>
                  <p style={{ marginTop: 8, fontSize: 16 }}>Stopped charging after two days and got hot.</p>
                  <div className="l-react"><span className="l-pill"><span className="l-beat">♥</span> 3</span><span className="l-pill">Reply · 1</span></div>
                </div>
                <div className="l-card">
                  <div className="l-row" style={{ paddingTop: 0 }}><b style={{ textAlign: "left" }}>Cough syrup</b><span className="m">12 Nov 2026</span></div>
                  <div className="m">Business: Roadside vendor · Onitsha, Anambra</div>
                  <p style={{ marginTop: 8, fontSize: 16 }}>Packaging spelling errors, no NAFDAC number.</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* stats */}
        <section id="problem">
          <Reveal className="l-head">
            <span className="l-tag">The problem</span>
            <h2>Why fakes are everyone&rsquo;s problem</h2>
          </Reveal>
          <div className="l-stats">
            {stats.map((s, i) => (
              <Reveal className="l-stat" delay={i * 110} key={s.label}>
                <span className={`l-ico ${s.tone}`}>{s.icon}</span>
                <b><CountUp to={s.n} suffix={s.suf} /></b>
                <p>{s.label}</p>
                <small>{s.src}</small>
              </Reveal>
            ))}
          </div>
          <p className="l-note">Sources: NAFDAC, INTA, UNODC. The drug figures are disputed.</p>
        </section>

        {/* how it works */}
        <section id="how">
          <Reveal className="l-head">
            <span className="l-tag">How it works</span>
            <h2>Three taps from the shelf to the answer</h2>
          </Reveal>
          <div className="l-steps">
            {[
              ["Scan or type", "Open Verify and point the camera at the pack, or pull up the sheet and type the number."],
              ["Read the result", "See Registered, Expired or Not found, then open the full product details."],
              ["Share what you find", "Report a fake with its address so other buyers know where to be careful."],
            ].map(([t, d], i) => (
              <Reveal className="l-step" delay={i * 160} key={t}>
                <span className="l-num">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* final call to action */}
        <Reveal className="l-final">
          <div>
            <h2>Check it before you buy it.</h2>
            <p>Open Verify and see how it answers in seconds.</p>
            <Link className="l-btn light l-pulse" href="/app">Open the app <span className="ar">→</span></Link>
          </div>
          <div className="l-basket"><Image src={basket} alt="A shopping basket full of groceries" sizes="340px" /></div>
        </Reveal>

        <p className="l-foot">Product data in this version is sample data. A live version should check NAFDAC&rsquo;s official register.</p>
      </div>
    </div>
  );
}
