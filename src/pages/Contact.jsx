import { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FaTachometerAlt } from "react-icons/fa";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";

const infoList = [
  {
    icon: FiMapPin,
    title: "Email Address",
    lines: ["info@webmail.com", "jobs@webexample.com"],
  },
  {
    icon: FiPhone,
    title: "Phone Number",
    lines: ["+1234-567 890", "+09876-543 210"],
  },
  {
    icon: FiMail,
    title: "Email & Web",
    lines: ["info@webmail.com", "jobs@webexample.com"],
  },
  {
    icon: FaTachometerAlt,
    title: "Opening Hours",
    lines: ["Fri to Wed: 6:00 Am to 8:00 Pm", "Thursday - Off"],
  },
];

const emptyForm = { name: "", email: "", phone: "", title: "", message: "" };

function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState(""); // "", "error" ya "success"

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!form.name.trim() || !emailOk || !form.message.trim()) {
      setStatus("error");
      return;
    }

    setStatus("success");
    setForm(emptyForm);
  };

  return (
    <>
      <Header />
      <PageBanner title="Contact Us" />

      {/* ---------- 4 info circles ---------- */}
      <section className="contact-info-section">
        <Container>
          <Row className="g-4">
            {infoList.map((item) => (
              <Col key={item.title} lg={3} sm={6}>
                <div className="contact-info-item">
                  <div className="contact-circle">
                    <item.icon size={26} />
                  </div>
                  <h5 className="contact-info-title">{item.title}</h5>
                  {item.lines.map((line) => (
                    <p key={line} className="contact-info-text">
                      {line}
                    </p>
                  ))}
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ---------- Map ---------- */}
      <Container>
        <div className="contact-narrow">
          <iframe
            title="Fiama location"
            className="contact-map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Brooklyn%20Botanic%20Garden%20Shop%2C%20900%20Washington%20Ave%2C%20Brooklyn&z=14&output=embed"
          />
        </div>
      </Container>

      {/* ---------- Form ---------- */}
      <section className="contact-form-section">
        <Container>
          <div className="contact-narrow">
            <h4 className="contact-form-title">Need Our Help! Please Send an Email.</h4>

            <Form onSubmit={handleSubmit} noValidate>
              <Row className="g-4">
                <Col md={6}>
                  <Form.Control
                    className="contact-field mb-4"
                    type="text"
                    name="name"
                    placeholder="Name:"
                    value={form.name}
                    onChange={handleChange}
                  />
                  <Form.Control
                    className="contact-field mb-4"
                    type="email"
                    name="email"
                    placeholder="Email:"
                    value={form.email}
                    onChange={handleChange}
                  />
                  <Form.Control
                    className="contact-field mb-4"
                    type="text"
                    name="phone"
                    placeholder="Phone Number:"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  <Form.Control
                    className="contact-field"
                    type="text"
                    name="title"
                    placeholder="Your Title:"
                    value={form.title}
                    onChange={handleChange}
                  />
                </Col>

                <Col md={6}>
                  <Form.Control
                    as="textarea"
                    className="contact-field contact-textarea"
                    name="message"
                    placeholder="Enter message"
                    value={form.message}
                    onChange={handleChange}
                  />
                </Col>
              </Row>

              <Button type="submit" className="btn-send">
                SEND MESSAGE
              </Button>

              {status === "error" && (
                <p className="contact-msg">Please complete the form and try again.</p>
              )}
              {status === "success" && (
                <p className="contact-msg contact-msg-success">
                  Thank you! Your message has been sent.
                </p>
              )}
            </Form>
          </div>
        </Container>
      </section>

      <BrandLogos />
      <Footer />
    </>
  );
}

export default Contact;