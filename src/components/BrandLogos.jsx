import { Container, Row, Col, Image } from "react-bootstrap";

const base = "https://tunatheme.com/tf/html/fiama-preview/fiama/img/brand-logo";
const logos = [1, 2, 3, 4, 5, 1];

function BrandLogos() {
  return (
    <section className="brand-section">
      <Container>
        <Row className="align-items-center g-4">
          {logos.map((n, i) => (
            <Col key={i} xs={6} sm={4} lg={2} className="text-center">
              <a href="#" className="brand-link">
                <Image src={`${base}/${n}.png`} alt="Brand Logo" fluid />
              </a>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default BrandLogos;