import { Container, Row, Col, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { promoBanners } from "../data/homeData";

function PromoBanners() {
  return (
    <section className="promo-section">
      <Container>
        <Row className="g-4">
          {promoBanners.map((b) => (
            <Col key={b.id} md={6}>
              <Link to="/" className="banner-link">
                <Image src={b.image} alt="Promo" fluid />
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default PromoBanners;