import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Image, Toast, ToastContainer } from "react-bootstrap";
import { FiSearch, FiShuffle, FiCheckCircle } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectWishlist,
  addToCart as addToCartAction,
  addToWishlist as addToWishlistAction,
} from "../store/shopSlice";
import { newArrivals } from "../data/homeData";
import QuickViewModal from "./QuickViewModal";

/* Live countdown: DAYS / HRS / MINS / SECS */
function Countdown() {
  const [target] = useState(
    () => Date.now() + (387 * 86400 + 11 * 3600 + 20 * 60 + 37) * 1000
  );
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diff = Math.max(0, target - now);
  const parts = [
    [Math.floor(diff / 86400000), "DAYS"],
    [Math.floor(diff / 3600000) % 24, "HRS"],
    [Math.floor(diff / 60000) % 60, "MINS"],
    [Math.floor(diff / 1000) % 60, "SECS"],
  ];

  return (
    <div className="countdown">
      {parts.map(([value, label]) => (
        <div key={label} className="countdown-cell">
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function NewArrivals() {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlist);
  const addToCart = (product, qty = 1) => dispatch(addToCartAction(product, qty));
  const addToWishlist = (product) => dispatch(addToWishlistAction(product));

  const [toast, setToast] = useState({ show: false, title: "", text: "", key: 0 });
  const [quickItem, setQuickItem] = useState(null);
  const [showQuick, setShowQuick] = useState(false);

  const notify = (title, text) =>
    setToast({ show: true, title, text, key: Date.now() });

  const openQuick = (item) => {
    setQuickItem(item);
    setShowQuick(true);
  };

  const handleCart = (item, qty = 1) => {
    addToCart(item, qty);
    notify("Added to cart!", `${item.name} (x${qty}) has been added to your cart.`);
  };

  const handleWishlist = (item) => {
    if (wishlist.some((w) => w.id === item.id)) {
      notify("Already in wishlist", `${item.name} is already in your wishlist.`);
      return;
    }
    addToWishlist({
      id: item.id,
      name: item.name,
      price: item.price,
      stock: "In Stock",
      image: item.image,
    });
    notify("Added to wishlist!", `${item.name} has been added to your wishlist.`);
  };

  return (
    <section className="arrival-section">
      <Container>
        <h2 className="section-title">new arrival items</h2>

        <Row className="g-4 mt-4">
          {newArrivals.map((item) => (
            <Col key={item.id} lg={3} sm={6}>
              <div className="p-card">
                <div className="p-img">
                  <span className={`p-badge ${item.badge === "HOT" ? "hot" : "sale"}`}>
                    {item.badge}
                  </span>

                  <Link to={`/product/${item.id}`}>
                    <Image src={item.image} alt={item.name} />
                  </Link>

                  {item.countdown && <Countdown />}

                  {/* Hover par neeche aane wali dark bar */}
                  <div className="p-bar">
                    <button type="button" title="Quick view" onClick={() => openQuick(item)}>
                      <FiSearch size={16} />
                    </button>
                    <button type="button" className="p-bar-cart" onClick={() => handleCart(item)}>
                      ADD TO CART
                    </button>
                    <button type="button" title="Quick view" onClick={() => openQuick(item)}>
                      <FiShuffle size={16} />
                    </button>
                  </div>
                </div>

                <div className="p-info text-center">
                  <Link to={`/product/${item.id}`} className="p-name">
                    {item.name}
                  </Link>
                  <div className="p-price">
                    ${item.price.toFixed(2)}
                    {item.oldPrice && <del>${item.oldPrice.toFixed(2)}</del>}
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Popup (search aur shuffle icon par khulta hai) */}
      <QuickViewModal
        key={quickItem ? quickItem.id : "none"}
        item={quickItem}
        show={showQuick}
        onHide={() => setShowQuick(false)}
        onAddToCart={handleCart}
        onWishlist={handleWishlist}
      />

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
    </section>
  );
}

export default NewArrivals;