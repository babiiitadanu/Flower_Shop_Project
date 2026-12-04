import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Image, Toast, ToastContainer } from "react-bootstrap";
import { FiSearch, FiShuffle, FiCheckCircle } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectWishlist,
  addToCart as addToCartAction,
  addToWishlist as addToWishlistAction,
} from "../store/shopSlice";
import { topProducts } from "../data/homeData";
import ItemSlider from "./ItemSlider";
import QuickViewModal from "./QuickViewModal";

function TopProducts() {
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

  const renderCard = (item) => (
    <div className="p-card">
      <div className="p-img">
        <span className={`p-badge ${item.badge === "HOT" ? "hot" : "sale"}`}>{item.badge}</span>

        <Link to={`/product/${item.id}`}>
          <Image src={item.image} alt={item.name} />
        </Link>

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
  );

  return (
    <section className="top-section">
      <Container>
        <h2 className="section-title">top products</h2>

        <div className="mt-5">
          <ItemSlider items={topProducts} perView={4} arrowTop="54%" renderItem={renderCard} />
        </div>
      </Container>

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

export default TopProducts;