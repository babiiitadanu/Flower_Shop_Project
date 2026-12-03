import { Container, Row, Col } from "react-bootstrap";
import { FiTruck, FiDollarSign, FiCreditCard, FiGift } from "react-icons/fi";

const features = [
  { icon: FiTruck, title: "Free shipping", text: "On all orders over $49.00" },
  { icon: FiDollarSign, title: "15 days returns", text: "Moneyback guarantee" },
  { icon: FiCreditCard, title: "Secure checkout", text: "Protected by Paypal" },
  { icon: FiGift, title: "Offer & gift here", text: "On all orders over" },
];

function FeatureBoxes() {
  return (
    <section className="feature-wrap">
      <Container>
        <div className="feature-box">
          <Row className="g-4">
            {features.map((f) => (
              <Col key={f.title} lg={3} sm={6}>
                <div className="feature-item">
                  <f.icon size={44} strokeWidth={1} className="feature-icon" />
                  <div>
                    <div className="feature-title">{f.title}</div>
                    <div className="feature-text">{f.text}</div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  );
}

export default FeatureBoxes;