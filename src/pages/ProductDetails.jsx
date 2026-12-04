import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Row, Col, Image, Button, Toast, ToastContainer } from "react-bootstrap";
import { FaRegStar, FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";
import { FiHeart, FiCheckCircle } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectWishlist,
  addToCart as addToCartAction,
  addToWishlist as addToWishlistAction,
} from "../store/shopSlice";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import ReviewsTab from "../components/ReviewsTab";
import ShippingTab from "../components/ShippingTab";
import { products, colors, sizes } from "../data/products";

/* key={id} lagane se related product par click karne par page naye sire se bharta hai */
function ProductDetails() {
  const { id } = useParams();
  return <ProductView key={id} id={id} />;
}

function ProductView({ id }) {
  const product = products[id];

  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlist);
  const addToCart = (item, quantity = 1) => dispatch(addToCartAction(item, quantity));
  const addToWishlist = (item) => dispatch(addToWishlistAction(item));

  const [mainImg, setMainImg] = useState(product ? product.images[0] : "");
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const [toast, setToast] = useState({ show: false, title: "", text: "", key: 0 });

  const notify = (title, text) =>
    setToast({ show: true, title, text, key: Date.now() });

  if (!product) {
    return (
      <>
        <Header />
        <Container className="py-5 text-center">
          <h3>Product not found</h3>
          <Link to="/">Back to Wishlist</Link>
        </Container>
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart({ ...product, image: product.images[0] }, qty);
    notify("Added to cart!", `${product.name} (x${qty}) has been added to your cart.`);
  };

  const handleWishlist = () => {
    if (wishlist.some((w) => w.id === product.id)) {
      notify("Already in wishlist", `${product.name} is already in your wishlist.`);
      return;
    }
    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      stock: "In Stock",
      image: product.images[0],
    });
    notify("Added to wishlist!", `${product.name} has been added to your wishlist.`);
  };

  const related = Object.values(products).filter((p) => p.id !== product.id);

  return (
    <>
      <Header />
      <PageBanner title="Products" />

      {/* ---------- Product top part ---------- */}
      <section className="product-section">
        <Container>
          <Row className="g-5">
            {/* Gallery */}
            <Col lg={6}>
              <div className="d-flex gap-3">
                <div className="thumb-list">
                  {product.images.map((src) => (
                    <div
                      key={src}
                      className={`thumb ${mainImg === src ? "active" : ""}`}
                      onClick={() => setMainImg(src)}
                    >
                      <Image src={src} alt="" fluid />
                    </div>
                  ))}
                </div>
                <div className="main-img flex-grow-1 text-center">
                  <Image src={mainImg} alt={product.name} fluid />
                </div>
              </div>
            </Col>

            {/* Details */}
            <Col lg={6}>
              <h2 className="product-title">{product.name}</h2>

              <div className="d-flex align-items-center flex-wrap gap-4 mb-4">
                <div>
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <span className="product-old-price">${product.oldPrice.toFixed(2)}</span>
                </div>
                <div className="product-stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FaRegStar key={n} size={12} />
                  ))}
                  <span className="ms-1">( {product.reviews} Reviews )</span>
                </div>
              </div>

              <p className="product-desc">{product.description}</p>

              {/* Color */}
              <h6 className="option-label">Color</h6>
              <div className="d-flex gap-2 mb-4">
                {colors.map((c) => (
                  <span
                    key={c}
                    role="button"
                    className={`color-dot ${color === c ? "active" : ""}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
              </div>

              {/* Size */}
              <h6 className="option-label">Size</h6>
              <div className="d-flex gap-4 mb-4">
                {sizes.map((s) => (
                  <span
                    key={s}
                    role="button"
                    className={`size-opt ${size === s ? "active" : ""}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Quantity + buttons */}
              <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
                <div className="qty-box">
                  <span role="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>-</span>
                  <span>{String(qty).padStart(2, "0")}</span>
                  <span role="button" onClick={() => setQty((q) => q + 1)}>+</span>
                </div>
                <Button className="btn-pdp-cart" onClick={handleAddToCart}>
                  ADD TO CART
                </Button>
                <Button className="btn-pdp-heart" onClick={handleWishlist} title="Add to wishlist">
                  <FiHeart size={18} />
                </Button>
              </div>

              {/* Share */}
              <div className="d-flex align-items-center gap-4 mb-4">
                <strong className="text-black">Share:</strong>
                <a href="#" className="share-icon"><FaFacebookF /></a>
                <a href="#" className="share-icon"><FaTwitter /></a>
                <a href="#" className="share-icon"><FaPinterestP /></a>
                <a href="#" className="share-icon"><FaInstagram /></a>
              </div>

              {/* SKU etc. */}
              <ul className="product-meta list-unstyled">
                <li><span>SKU:</span> 12345</li>
                <li><span>Categories:</span> Flower</li>
                <li>
                  <span>Tags:</span>
                  <a href="#">Love</a>, <a href="#">Flower</a>, <a href="#">Heart</a>
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ---------- Tabs ---------- */}
      <section className="pb-5">
        <Container>
          <div className="tab-bar">
            {[
              ["description", "Description"],
              ["reviews", "Reviews"],
              ["shipping", "Shipping"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`tab-btn ${tab === key ? "active" : ""}`}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="tab-content-box">
            {tab === "description" && (
              <p className="desc-text">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore
                et dolore magna aliqua. Ut enim ad minim veniam, quis nost exercit ullamco laboris nisi ut aliquip ex
                ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur Excepte sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit volu accusantium
                doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
                architecto beatae vitae dicta sunt explica Nemllo enim ipsam voluptatem quia voluptas sit aspernatur
                aut odit aut fugit,
              </p>
            )}

            {/* Reviews tab chhupta hai par band nahi hota, taaki naye reviews tab badalne par na jaayein */}
            <div className={tab === "reviews" ? "" : "d-none"}>
              <ReviewsTab />
            </div>

            {tab === "shipping" && <ShippingTab />}
          </div>
        </Container>
      </section>

      {/* ---------- Related products ---------- */}
      <section className="related-section">
        <Container>
          <h2 className="related-title">related products</h2>
          <Row className="g-4 justify-content-center">
            {related.map((p) => (
              <Col key={p.id} md={4} lg={3} sm={6}>
                <div className="related-card text-center">
                  <Link to={`/product/${p.id}`} className="related-img">
                    <Image src={p.images[0]} alt={p.name} fluid />
                  </Link>
                  <Link to={`/product/${p.id}`} className="related-name">{p.name}</Link>
                  <div className="related-price">${p.price.toFixed(2)}</div>
                  <Button
                    className="btn-add-cart mt-2"
                    size="sm"
                    onClick={() => {
                      addToCart({ ...p, image: p.images[0] }, 1);
                      notify("Added to cart!", `${p.name} has been added to your cart.`);
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ---------- Notification ---------- */}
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

export default ProductDetails;