import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";

/* Demo login: email demo@example.com, password 123456 */
const DEMO_EMAIL = "demo@example.com";
const DEMO_PASSWORD = "123456";

function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState({ variant: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setAlert({ variant: "danger", text: "Please enter your email and password." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setAlert({ variant: "danger", text: "Please enter a valid email address." });
      return;
    }
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      navigate("/my-account");
      return;
    }
    setAlert({
      variant: "danger",
      text: "Incorrect email or password. (Demo login: demo@example.com / 123456)",
    });
  };

  return (
    <>
      <Header />
      <PageBanner title="Sign In" />

      <section className="py-5 my-4">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-semibold text-dark">
              Sign In
              <br />
              To Your Account
            </h2>
            <p className="small text-dark mt-3">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              <br />
              Sit aliquid, Non distinctio vel iste.
            </p>
          </div>

          <Row className="g-5 justify-content-center align-items-center">
            {/* Sign in form */}
            <Col md={6} lg={5}>
              <Form onSubmit={handleSubmit} noValidate>
                <Form.Control
                  className="co-field mb-4"
                  type="email"
                  placeholder="Email*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Form.Control
                  className="co-field mb-4"
                  type="password"
                  placeholder="Password*"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <Button type="submit" className="btn-place">
                  SIGN IN
                </Button>

                {alert.text && (
                  <Alert variant={alert.variant} className="mt-3 mb-0 small">
                    {alert.text}
                  </Alert>
                )}

                <div className="mt-4">
                  <a
                    href="#"
                    className="small text-secondary text-uppercase text-decoration-none"
                    onClick={(e) => {
                      e.preventDefault();
                      setAlert({
                        variant: "info",
                        text: "Password reset is not available in this demo yet.",
                      });
                    }}
                  >
                    Forgotten your password?
                  </a>
                </div>
              </Form>
            </Col>

            {/* Create account */}
            <Col md={6} lg={5} className="text-center">
              <h6 className="text-uppercase text-dark mb-3">Don't have an account?</h6>
              <p className="small text-dark">
                Add items to your wishlist, get personalised recommendations,
                <br />
                check out more quickly, track your orders, register
              </p>
              <Button
                className="btn-place mt-3"
                onClick={() =>
                  setAlert({ variant: "info", text: "The Register page is coming soon." })
                }
              >
                CREATE ACCOUNT
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <BrandLogos />
      <Footer />
    </>
  );
}

export default SignIn;