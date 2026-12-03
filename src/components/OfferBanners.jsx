import { Container, Row, Col, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { offerBanners } from "../data/homeData";

function OfferBanners() {
  return (
    <section className="offer-section">
      <Container>
        <Row className="g-4">
          {offerBanners.map((b) => (
            <Col key={b.id} md={4}>
              <Link to="/" className="banner-link">
                <Image src={b.image} alt="Offer" fluid />
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default OfferBanners;