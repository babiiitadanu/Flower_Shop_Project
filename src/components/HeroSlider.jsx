import { useState } from "react";
import { Carousel, Container, Button, Image } from "react-bootstrap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { slides } from "../data/homeData";

function HeroSlider() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <section className="hero">
      <Carousel
        activeIndex={index}
        onSelect={setIndex}
        controls={false}
        indicators={false}
        fade
        interval={2000}
        pause={false}
      >
        {slides.map((s) => (
          <Carousel.Item key={s.id}>
            <div className="hero-slide">
              <Container className="hero-inner">
                <div className="hero-text">
                  <h1 className="hero-title">{s.title}</h1>
                  <h4 className="hero-subtitle">{s.subtitle}</h4>
                  <div className="hero-line" />
                  <p className="hero-desc">{s.text}</p>
                  <Button as={Link} to="/" className="btn-shop-now">
                    Shop Now
                  </Button>
                </div>
              </Container>
              <Image src={s.image} alt={s.title} className="hero-img" />
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      <button type="button" className="hero-arrow hero-prev" onClick={prev} aria-label="Previous">
        <FiChevronLeft size={20} />
      </button>
      <button type="button" className="hero-arrow hero-next" onClick={next} aria-label="Next">
        <FiChevronRight size={20} />
      </button>
    </section>
  );
}

export default HeroSlider;