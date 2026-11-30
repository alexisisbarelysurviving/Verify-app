// A phone that keeps demonstrating the app: scan, type a number, get a result.
export default function HeroPhone() {
  return (
    <div className="l-phone big" aria-hidden="true">
      <div className="l-screen">
        <div className="l-isl" />
        <div className="l-vf"><i /><i /><i /><i /><div className="l-scn" /></div>
        <div className="l-h">Is it original?</div>
        <div className="l-field">
          <div className="l-lab">NAFDAC number</div>
          <div className="l-in"><span className="l-typ">A1-8506</span><span className="l-caret" /></div>
          <div className="l-pbtn">Check this code</div>
        </div>
        <div className="l-result l-resc">
          <h4>Registered</h4>
          <div>Paracetamol 500mg Tablets</div>
          <small>Greenleaf Pharma Ltd. Expires 13 Mar 2027.</small>
        </div>
      </div>
    </div>
  );
}
