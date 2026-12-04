import { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { FiCheck } from "react-icons/fi";
import { useSelector } from "react-redux";
import { selectOrders } from "../store/shopSlice";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";

const steps = ["Order Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];
const money = (n) => `$${n.toFixed(2)}`;

/* "#FIAMA-12345", "fiama-12345" aur "12345" teeno ek hi maane jaate hain */
const clean = (text) => text.trim().toUpperCase().replace("#", "").replace("FIAMA-", "");

function OrderTracking() {
  const orders = useSelector(selectOrders);

  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();

    if (!orderId.trim() || !email.trim()) {
      setError("Please enter your Order ID and billing email.");
      setOrder(null);
      return;
    }

    const found = orders.find(
      (o) =>
        clean(o.number) === clean(orderId) &&
        o.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!found) {
      setError("We could not find an order with this Order ID and email.");
      setOrder(null);
      return;
    }

    setError("");
    setOrder(found);
  };

  return (
    <>
      <Header />
      <PageBanner title="Order Tracking" />

      <section className="track-section">
        <Container>
          <div className="track-narrow">
            <p className="track-intro">
              To track your order please enter your Order ID in the box below and press the "Track Order"
              button. This was given to you on your receipt and in the confirmation email you should have
              received.
            </p>

            <Form onSubmit={handleTrack} noValidate>
              <Form.Label className="track-label">Order ID</Form.Label>
              <Form.Control
                className="co-field mb-4"
                type="text"
                placeholder="Found in your order confirmation email."
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />

              <Form.Label className="track-label">Billing email</Form.Label>
              <Form.Control
                className="co-field mb-4"
                type="email"
                placeholder="Email you used during checkout."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="text-center">
                <Button type="submit" className="btn-place">
                  TRACK ORDER
                </Button>
              </div>

              {error && <p className="coupon-msg error text-center mx-0">{error}</p>}
            </Form>

            {/* ---------- Order mil gaya ---------- */}
            {order && (
              <div className="track-result">
                <div className="d-flex justify-content-between flex-wrap gap-2">
                  <h5 className="track-order-no">Order {order.number}</h5>
                  <span className="track-date">Placed on {order.date}</span>
                </div>

                <div className="track-steps">
                  {steps.map((label, i) => (
                    <div key={label} className={`track-step ${i <= order.step ? "done" : ""}`}>
                      <div className="track-dot">{i <= order.step && <FiCheck size={14} />}</div>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                <table className="totals-table">
                  <tbody>
                    {order.items.map((item) => (
                      <tr key={item.name}>
                        <td>
                          {item.name} <strong>× {item.qty}</strong>
                        </td>
                        <td>{money(item.price * item.qty)}</td>
                      </tr>
                    ))}
                    {order.discount > 0 && (
                      <tr>
                        <td>Discount</td>
                        <td>-{money(order.discount)}</td>
                      </tr>
                    )}
                    <tr>
                      <td>Shipping and Handing</td>
                      <td>{money(order.shipping)}</td>
                    </tr>
                    <tr className="totals-final">
                      <td>Order Total</td>
                      <td>{money(order.total)}</td>
                    </tr>
                  </tbody>
                </table>

                <p className="track-method">
                  Payment method: <strong>{order.method}</strong>
                </p>
              </div>
            )}
          </div>
        </Container>
      </section>

      <BrandLogos />
      <Footer />
    </>
  );
}

export default OrderTracking;