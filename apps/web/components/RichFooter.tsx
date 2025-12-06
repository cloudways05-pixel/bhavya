import Logo from "./Logo";

export default function RichFooter() {
  return (
    <footer className="footer-red">
      <div className="footer-wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="footer-desc">The most trusted matrimonial platform helping thousands of people find their perfect life partner. We believe in happy beginnings.</p>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a className="footer-link" href="#">About Us</a>
            <a className="footer-link" href="#">Careers</a>
            <a className="footer-link" href="#">Success Stories</a>
            <a className="footer-link" href="#">Contact Us</a>
          </div>
          <div className="footer-col">
            <h4>Help & Support</h4>
            <a className="footer-link" href="#">24x7 Live Help</a>
            <a className="footer-link" href="#">Feedback</a>
            <a className="footer-link" href="#">FAQs</a>
            <a className="footer-link" href="#">Safety Tips</a>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <a className="footer-link" href="#">Privacy Policy</a>
            <a className="footer-link" href="#">Terms of Use</a>
            <a className="footer-link" href="#">Be Safe Online</a>
            <a className="footer-link" href="#">Report Misuse</a>
          </div>
        </div>
        <div className="footer-divider" />
        <div className="copyright">© {new Date().getFullYear()} Saathiya. All rights reserved.</div>
      </div>
    </footer>
  );
}

