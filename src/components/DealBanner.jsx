import { Container, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { dealBanner } from "../data/homeData";

function DealBanner() {
  return (
    <section className="deal-section">
      <Container>
        <Link to="/shop" className="banner-link">
          <Image src={dealBanner.image} alt="Deal of the day" fluid />
        </Link>
      </Container>
    </section>
  );
}

export default DealBanner;