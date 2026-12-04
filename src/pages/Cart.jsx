import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Table,
  Image,
  Button,
  Form,
  Toast,
  ToastContainer,
} from "react-bootstrap";
import { FiCheckCircle } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCart,
  selectCartTotal,
  removeFromCart as removeFromCartAction,
  updateQty as updateQtyAction,
} from "../store/shopSlice";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";
import { products } from "../data/products";

const COUPON_CODE = "FIAMA10"; // 10% discount
const SHIPPING = 15;

const money = (n) => `$${n.toFixed(2)}`;

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCart);
  const cartTotal = useSelector(selectCartTotal);
  const removeFromCart = (id) => dispatch(removeFromCartAction(id));
  const updateQty = (id, qty) => dispatch(updateQtyAction(id, qty));

  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState({ type: "", text: "" });
  const [toast, setToast] = useState({ show: false, title: "", text: "", key: 0 });

  const notify = (title, text) =>
    setToast({ show: true, title, text, key: Date.now() });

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

  return (
    <>
      <Header />
      <PageBanner title="Cart" />

      <section className="cart-section">
        <Container>
          {cart.length === 0 ? (
            <div className="text-center py-5">
              <h4 className="text-black mb-3">Your cart is empty</h4>
              <Link to="/shop">Continue shopping</Link>
            </div>
          ) : (
            <>
              <Table responsive className="wishlist-table cart-table">
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td className="text-center" style={{ width: 60 }}>
                        <span
                          className="remove-x"
                          role="button"
                          title="Remove"
                          onClick={() => removeFromCart(item.id)}
                        >
                          x
                        </span>
                      </td>
                      <td className="text-center" style={{ width: 140 }}>
                        <Image src={item.image} alt={item.name} width={80} className="cart-row-img" />
                      </td>
                      <td className="text-center">
                        {products[item.id] ? (
                          <Link to={`/product/${item.id}`} className="wish-name">
                            {item.name}
                          </Link>
                        ) : (
                          <span className="wish-name">{item.name}</span>
                        )}
                      </td>
                      <td className="text-center">{money(item.price)}</td>
                      <td className="text-center">
                        <div className="qty-box cart-qty">
                          <span role="button" onClick={() => updateQty(item.id, item.qty - 1)}>
                            -
                          </span>
                          <span>{String(item.qty).padStart(2, "0")}</span>
                          <span role="button" onClick={() => updateQty(item.id, item.qty + 1)}>
                            +
                          </span>
                        </div>
                      </td>
                      <td className="text-center fw-bold">{money(item.price * item.qty)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              {/* Coupon + Update Cart */}
              <div className="coupon-row">
                <div className="d-flex">
                  <Form.Control
                    className="coupon-input"
                    type="text"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <Button className="btn-coupon" onClick={handleCoupon}>
                    Apply Coupon
                  </Button>
                </div>
                <Button
                  className="btn-update"
                  onClick={() => notify("Cart updated", "Your cart has been updated.")}
                >
                  Update Cart
                </Button>
              </div>

              {couponMsg.text && (
                <p className={`coupon-msg ${couponMsg.type}`}>{couponMsg.text}</p>
              )}

              {/* Cart totals */}
              <Row>
                <Col lg={{ span: 4, offset: 8 }}>
                  <div className="totals-box">
                    <h5 className="totals-title">Cart Totals</h5>
                    <table className="totals-table">
                      <tbody>
                        <tr>
                          <td>Cart Subtotal</td>
                          <td>{money(subtotal)}</td>
                        </tr>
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
                    <Button as={Link} to="/checkout" className="btn-checkout">
                      Proceed to checkout
                    </Button>
                  </div>
                </Col>
              </Row>
            </>
          )}
        </Container>
      </section>

      <BrandLogos />
      <Footer />

      <ToastContainer position="top-end" className="p-3 position-fixed" style={{ zIndex: 2000 }}>
        <Toast
          key={toast.key}
          show={toast.show}
          onClose={() => setToast((t) => ({ ...t, show: false }))}
          delay={2500}
          autohide
          className="cart-toast"
        >
          <Toast.Body className="d-flex align-items-center gap-3">
            <FiCheckCircle size={26} />
            <div>
              <strong>{toast.title}</strong>
              <div>{toast.text}</div>
            </div>
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}

export default Cart;