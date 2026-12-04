import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaUser, FaEnvelope, FaPhoneAlt, FaGlobe, FaPencilAlt } from "react-icons/fa";
import { FiArrowDown, FiCheckCircle } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCart,
  selectCartTotal,
  clearCart as clearCartAction,
  addOrder as addOrderAction,
} from "../store/shopSlice";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";

const COUPON_CODE = "FIAMA10"; // 10% discount
const SHIPPING = 15;
const cardsImg = "https://tunatheme.com/tf/html/fiama-preview/fiama/img/icons/payment-6.png";

const countries = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Bangladesh",
  "Nepal",
  "Japan",
  "Singapore",
  "United Arab Emirates",
];

const payNames = { check: "Check payments", cod: "Cash on delivery", paypal: "PayPal" };
const payDesc = {
  check: "Please send a check to our store address. Your order will ship once the check clears.",
  cod: "Pay with cash upon delivery.",
  paypal: "Pay via PayPal. You can pay with your credit card if you don't have a PayPal account.",
};

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  companyAddress: "",
  country: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  zip: "",
  notes: "",
};

const required = ["firstName", "lastName", "email", "phone", "country", "address", "city", "state", "zip"];
const money = (n) => `$${n.toFixed(2)}`;

/* Ek input box (icon ke saath ya bina) */
function Field({ name, placeholder, icon: Icon, form, errors, onChange, type = "text" }) {
  return (
    <div className="co-wrap">
      <Form.Control
        type={type}
        name={name}
        placeholder={placeholder}
        value={form[name]}
        onChange={onChange}
        className={`co-field ${errors[name] ? "invalid" : ""}`}
      />
      {Icon && <Icon className="co-icon" size={13} />}
    </div>
  );
}

function Checkout() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCart);
  const cartTotal = useSelector(selectCartTotal);
  const clearCart = () => dispatch(clearCartAction());
  const addOrder = (order) => dispatch(addOrderAction(order));

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [createAccount, setCreateAccount] = useState(false);
  const [payment, setPayment] = useState("cod");
  const [formMsg, setFormMsg] = useState("");

  const [showLogin, setShowLogin] = useState(false);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [loginMsg, setLoginMsg] = useState("");

  const [showCoupon, setShowCoupon] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState({ type: "", text: "" });

  const [placed, setPlaced] = useState(null); // order ke baad ki detail

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: false });
  };

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === COUPON_CODE) {
      setCouponApplied(true);
      setCouponMsg({ type: "success", text: "Coupon applied! You got 10% off." });
    } else {
      setCouponApplied(false);
      setCouponMsg({ type: "error", text: "Invalid coupon code." });
    }
  };

  const subtotal = cartTotal;
  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = cart.length > 0 ? SHIPPING : 0;
  const vat = 0;
  const total = subtotal - discount + shipping + vat;

  const handlePlaceOrder = () => {
    const newErrors = {};
    required.forEach((key) => {
      if (!form[key].trim()) newErrors[key] = true;
    });
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = true;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setFormMsg("Please fill in all required fields correctly.");
      window.scrollTo({ top: 300, behavior: "smooth" });
      return;
    }

    setFormMsg("");

    const orderNumber = `#FIAMA-${Math.floor(10000 + Math.random() * 90000)}`;

    // Order Tracking page ke liye order save karo
    addOrder({
      number: orderNumber,
      email: form.email.trim(),
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      step: 0,
      items: cart.map((item) => ({ name: item.name, qty: item.qty, price: item.price })),
      shipping,
      discount,
      total,
      method: payNames[payment],
    });

    setPlaced({
      number: orderNumber,
      total,
      method: payNames[payment],
      name: form.firstName.trim(),
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ---------- Order ho gaya: Thank you screen ---------- */
  if (placed) {
    return (
      <>
        <Header />
        <PageBanner title="Checkout" />
        <section className="checkout-section">
          <Container>
            <div className="co-done">
              <FiCheckCircle size={64} className="co-done-icon" />
              <h3>Thank you, {placed.name}! Your order has been placed.</h3>
              <p>
                Order number: <strong>{placed.number}</strong>
              </p>
              <p>
                Payment method: <strong>{placed.method}</strong>
              </p>
              <p>
                Order total: <strong>{money(placed.total)}</strong>
              </p>
              <Button as={Link} to="/shop" className="btn-place">
                Continue Shopping
              </Button>
            </div>
          </Container>
        </section>
        <Footer />
      </>
    );
  }

  /* ---------- Cart khaali hai ---------- */
  if (cart.length === 0) {
    return (
      <>
        <Header />
        <PageBanner title="Checkout" />
        <section className="checkout-section">
          <Container>
            <div className="co-done">
              <h4 className="text-black mb-3">Your cart is empty</h4>
              <Link to="/shop">Continue shopping</Link>
            </div>
          </Container>
        </section>
        <Footer />
      </>
    );
  }

  const fieldProps = { form, errors, onChange: handleChange };

  return (
    <>
      <Header />
      <PageBanner title="Checkout" />

      <section className="checkout-section">
        <Container>
          <div className="co-narrow">
            {/* ---------- Returning customer ---------- */}
            <div className="co-notice">
              Returning customer?{" "}
              <button type="button" className="co-link" onClick={() => setShowLogin(!showLogin)}>
                Click here to login
              </button>
            </div>

            {showLogin && (
              <div className="co-drop">
                <Row className="g-3">
                  <Col md={5}>
                    <Form.Control
                      className="co-field"
                      type="email"
                      placeholder="Email address"
                      value={login.email}
                      onChange={(e) => setLogin({ ...login, email: e.target.value })}
                    />
                  </Col>
                  <Col md={5}>
                    <Form.Control
                      className="co-field"
                      type="password"
                      placeholder="Password"
                      value={login.password}
                      onChange={(e) => setLogin({ ...login, password: e.target.value })}
                    />
                  </Col>
                  <Col md={2}>
                    <Button
                      className="btn-place w-100"
                      onClick={() => setLoginMsg("Login is not available in this demo yet.")}
                    >
                      LOGIN
                    </Button>
                  </Col>
                </Row>
                {loginMsg && <p className="coupon-msg error mx-0">{loginMsg}</p>}
              </div>
            )}

            {/* ---------- Coupon ---------- */}
            <div className="co-notice">
              Have a coupon?{" "}
              <button type="button" className="co-link" onClick={() => setShowCoupon(!showCoupon)}>
                Click here to enter your code
              </button>
            </div>

            {showCoupon && (
              <div className="co-drop">
                <div className="d-flex flex-wrap gap-2">
                  <Form.Control
                    className="co-field"
                    style={{ maxWidth: 260 }}
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <Button className="btn-coupon" onClick={handleCoupon}>
                    Apply Coupon
                  </Button>
                </div>
                {couponMsg.text && (
                  <p className={`coupon-msg ${couponMsg.type} mx-0`}>{couponMsg.text}</p>
                )}
              </div>
            )}

            {/* ---------- Billing Details ---------- */}
            <div className="tab-heading mt-4 mb-4">Billing Details</div>

            <div className="co-box">
              <h6 className="co-label">Personal Information</h6>
              <Row className="g-4 mb-4">
                <Col md={6}>
                  <Field name="firstName" placeholder="First name" icon={FaUser} {...fieldProps} />
                </Col>
                <Col md={6}>
                  <Field name="lastName" placeholder="Last name" icon={FaUser} {...fieldProps} />
                </Col>
                <Col md={6}>
                  <Field name="email" placeholder="email address" icon={FaEnvelope} {...fieldProps} />
                </Col>
                <Col md={6}>
                  <Field name="phone" placeholder="phone number" icon={FaPhoneAlt} {...fieldProps} />
                </Col>
                <Col md={6}>
                  <Field name="company" placeholder="Company name (optional)" icon={FaGlobe} {...fieldProps} />
                </Col>
                <Col md={6}>
                  <Field
                    name="companyAddress"
                    placeholder="Company address (optional)"
                    icon={FaGlobe}
                    {...fieldProps}
                  />
                </Col>
              </Row>

              {/* Country */}
              <h6 className="co-label">Country</h6>
              <div className="co-select-wrap mb-4">
                <Form.Select
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className={`co-select ${errors.country ? "invalid" : ""}`}
                >
                  <option value="">Select Country</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Form.Select>
                <FiArrowDown className="co-select-icon" size={14} />
              </div>

              {/* Address */}
              <h6 className="co-label">Address</h6>
              <Row className="g-4 mb-4">
                <Col md={6}>
                  <Field name="address" placeholder="House number and street name" {...fieldProps} />
                </Col>
                <Col md={6}>
                  <Field name="apartment" placeholder="Apartment, suite, unit etc. (optional)" {...fieldProps} />
                </Col>
              </Row>

              {/* City / State / Zip */}
              <Row className="g-4 mb-4">
                <Col md={4}>
                  <h6 className="co-label">Town / City</h6>
                  <Field name="city" placeholder="City" {...fieldProps} />
                </Col>
                <Col md={4}>
                  <h6 className="co-label">State</h6>
                  <Field name="state" placeholder="State" {...fieldProps} />
                </Col>
                <Col md={4}>
                  <h6 className="co-label">Zip</h6>
                  <Field name="zip" placeholder="Zip" {...fieldProps} />
                </Col>
              </Row>

              <Form.Check
                type="checkbox"
                id="create-account"
                className="co-radio mb-4"
                label="Create an account?"
                checked={createAccount}
                onChange={(e) => setCreateAccount(e.target.checked)}
              />

              <h6 className="co-label">Order Notes (optional)</h6>
              <div className="co-wrap">
                <Form.Control
                  as="textarea"
                  name="notes"
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  value={form.notes}
                  onChange={handleChange}
                  className="co-field co-textarea"
                />
                <FaPencilAlt className="co-icon co-icon-top" size={13} />
              </div>
            </div>

            {/* ---------- Payment + Cart Totals ---------- */}
            <Row className="co-bottom">
              <Col lg={6}>
                <div className="tab-heading mb-4">Payment Method</div>

                <div className="pay-box">
                  {["check", "cod", "paypal"].map((key) => (
                    <div className="pay-option" key={key}>
                      <Form.Check
                        type="radio"
                        id={`pay-${key}`}
                        name="payment"
                        className="co-radio"
                        checked={payment === key}
                        onChange={() => setPayment(key)}
                        label={
                          key === "paypal" ? (
                            <span className="d-inline-flex align-items-center gap-3">
                              PayPal
                              <img src={cardsImg} alt="Cards" height="26" />
                            </span>
                          ) : (
                            payNames[key]
                          )
                        }
                      />
                      {payment === key && <div className="pay-desc">{payDesc[key]}</div>}
                    </div>
                  ))}
                </div>

                <p className="co-privacy">
                  Your personal data will be used to process your order, support your experience throughout this
                  website, and for other purposes described in our privacy policy.
                </p>

                <Button className="btn-place" onClick={handlePlaceOrder}>
                  PLACE ORDER
                </Button>

                {formMsg && <p className="coupon-msg error mx-0">{formMsg}</p>}
              </Col>

              <Col lg={{ span: 5, offset: 1 }}>
                <div className="tab-heading mb-4">Cart Totals</div>

                <table className="totals-table">
                  <tbody>
                    {cart.map((item) => (
                      <tr key={item.id}>
                        <td>
                          {item.name} <strong>× {item.qty}</strong>
                        </td>
                        <td>{money(item.price * item.qty)}</td>
                      </tr>
                    ))}
                    {couponApplied && (
                      <tr>
                        <td>Discount (10%)</td>
                        <td>-{money(discount)}</td>
                      </tr>
                    )}
                    <tr>
                      <td>Shipping and Handing</td>
                      <td>{money(shipping)}</td>
                    </tr>
                    <tr>
                      <td>Vat</td>
                      <td>{money(vat)}</td>
                    </tr>
                    <tr className="totals-final">
                      <td>Order Total</td>
                      <td>{money(total)}</td>
                    </tr>
                  </tbody>
                </table>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      <BrandLogos />
      <Footer />
    </>
  );
}

export default Checkout;