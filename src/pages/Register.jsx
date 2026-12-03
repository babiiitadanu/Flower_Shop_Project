import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function Register() {
  return (
    <Container fluid className="py-5">
      <Row className="justify-content-center">
        <Col xs={12} md={6} lg={5}>
          {/* HEADING */}
          <div className="text-center mb-5">
            <h2 className="fw-normal mb-0">Register</h2>

            <h2 className="fw-semibold mb-3">Your Account</h2>

            <p className="small mb-1">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            </p>

            <p className="small mb-0">Sit aliquid, Non distinctio vel iste.</p>
          </div>

          {/* REGISTER FORM */}
          <Form>
            <Form.Group className="mb-4">
              <Form.Control
                type="text"
                placeholder="First Name"
                className="border-0 rounded-0 bg-light py-3 px-3"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="text"
                placeholder="Last Name"
                className="border-0 rounded-0 bg-light py-3 px-3"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="email"
                placeholder="Email*"
                required
                className="border-0 rounded-0 bg-light py-3 px-3"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="password"
                placeholder="Password*"
                required
                className="border-0 rounded-0 bg-light py-3 px-3"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="password"
                placeholder="Confirm Password*"
                required
                className="border-0 rounded-0 bg-light py-3 px-3"
              />
            </Form.Group>

            {/* CHECKBOXES */}
            <Form.Check
              type="checkbox"
              className="small mb-2 text-secondary"
              label={
                <>
                  I consent to Herboil processing my personal data in order to
                  send personalized marketing material in accordance with the
                  consent form and the privacy policy.
                </>
              }
            />

            <Form.Check
              type="checkbox"
              className="small mb-4 text-secondary"
              label={
                <>
                  By clicking "create account", I consent to the privacy policy.
                </>
              }
            />

            {/* CREATE ACCOUNT BUTTON */}
            <Button
              type="submit"
              className="rounded-0 px-5 py-3 fw-semibold border-0"
              style={{ backgroundColor: "#E34D70" }}
            >
              CREATE ACCOUNT
            </Button>

            {/* TERMS */}
            <div className="text-center">
              <p className="small mt-1 mb-4">
                By creating an account, you agree to our:
              </p>

              <div className="small d-flex justify-content-center gap-4">
                <a href="#" className="text-dark text-decoration-none">
                  TERMS OF CONDITIONS
                </a>

                <span>|</span>

                <a href="#" className="text-dark text-decoration-none">
                  PRIVACY POLICY
                </a>
              </div>
            </div>

            {/* LOGIN LINK */}
            <div className="text-center mt-5">
              <a href="#" className="text-secondary text-decoration-none small">
                ALREADY HAVE AN ACCOUNT ?
              </a>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}
