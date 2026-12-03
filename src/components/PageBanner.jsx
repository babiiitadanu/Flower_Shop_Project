import { Container, Breadcrumb } from "react-bootstrap";
import { Link } from "react-router-dom";

function PageBanner({ title, crumb }) {
  return (
    <section className="page-banner text-center">
      <Container>
        <h1 className="page-banner-title">{title}</h1>
        <Breadcrumb listProps={{ className: "justify-content-center mb-0" }} className="page-breadcrumb">
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item active>{crumb || title}</Breadcrumb.Item>
        </Breadcrumb>
      </Container>
    </section>
  );
}

export default PageBanner;