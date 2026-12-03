import { Container, Image } from "react-bootstrap";
import { FiMessageSquare } from "react-icons/fi";
import { newsList } from "../data/homeData";
import ItemSlider from "./ItemSlider";

function LatestNews() {
  const renderNews = (n) => (
    <div className="news-card">
      <a href="#" className="news-img">
        <Image src={n.image} alt={n.title} />
      </a>

      <div className="news-meta">
        <span>{n.date}</span>
        <span className="news-comments">
          <FiMessageSquare size={13} /> {n.comments}
        </span>
      </div>

      <h5 className="news-title">
        <a href="#">{n.title}</a>
      </h5>
      <div className="news-line" />
    </div>
  );

  return (
    <section className="news-section">
      <Container>
        <h2 className="section-title">latest news</h2>

        <div className="mt-5">
          <ItemSlider items={newsList} perView={3} arrowTop="58%" renderItem={renderNews} />
        </div>
      </Container>
    </section>
  );
}

export default LatestNews;