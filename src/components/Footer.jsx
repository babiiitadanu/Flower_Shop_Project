import { Container, Row, Col, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";

const payment = "https://tunatheme.com/tf/html/fiama-preview/fiama/img/icons/payment-6.png";

const menus = [
  {
    title: "My Accoout",
    links: [
      { label: "My account" },
      { label: "Checkout" },
      { label: "Contact us" },
      { label: "Shopping Cart" },
      { label: "Wishlist", to: "/" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Store Location" },
      { label: "Orders Tracking" },
      { label: "Size Guide" },
      { label: "My account" },
      { label: "FAQs" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Privacy Page" },
      { label: "About us" },
      { label: "Careers" },
      { label: "Delivery Inforamtion" },
      { label: "Term & Conditions" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Shipping Policy" },
      { label: "Help & Contact Us" },
      { label: "Returns & Refunds" },
      { label: "Online Stores" },
      { label: "Terms and Conditions" },
    ],
  },
];

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4">
          {/* Chaar link columns */}
          {menus.map((menu) => (
            <Col key={menu.title} lg md={4} sm={6}>
              <h6 className="footer-title">{menu.title}</h6>
              <ul className="footer-links list-unstyled">
                {menu.links.map((l) => (
                  <li key={l.label}>
                    {l.to ? <Link to={l.to}>{l.label}</Link> : <a href="#">{l.label}</a>}
                  </li>
                ))}
              </ul>
            </Col>
          ))}

          {/* About Our Shop */}
          <Col lg md={4} sm={6}>
            <h6 className="footer-title">About Our Shop</h6>
            <p className="footer-hover footer-about">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmo incididunt ut labore et dolore
            </p>

            <div className="footer-hover footer-contact">
              <FiMapPin size={14} />
              <span>Brooklyn, New York, United States</span>
            </div>
            <div className="footer-contact">
              <FiPhone size={14} />
              <a href="tel:+0123456789">+0123-456789</a>
            </div>
            <div className="footer-contact">
              <FiMail size={14} />
              <a href="mailto:example@example.com">example@example.com</a>
            </div>

            <Image src={payment} alt="Payment" className="footer-payment" />
          </Col>
        </Row>

        {/* Sabse neeche wali line */}
        <div className="footer-bottom">
          <span className="footer-hover footer-copy">© 2026 - Just For You</span>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><FaFacebookF size={12} /></a>
            <a href="#" aria-label="Twitter"><FaTwitter size={12} /></a>
            <a href="#" aria-label="Pinterest"><FaPinterestP size={12} /></a>
            <a href="#" aria-label="Instagram"><FaInstagram size={12} /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;