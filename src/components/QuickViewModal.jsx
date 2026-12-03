import { useState } from "react";
import { Modal, Row, Col, Image, Button } from "react-bootstrap";
import { FaRegStar, FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";
import { FiHeart, FiX } from "react-icons/fi";
import { products, colors, sizes } from "../data/products";

function QuickViewModal({ item, show, onHide, onAddToCart, onWishlist }) {
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);

  if (!item) return null;

  // Naam, price, reviews aur description products.js se aate hain
  const info = products[item.id] || item;
  const oldPrice = info.oldPrice || item.oldPrice;

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      dialogClassName="quick-dialog"
      contentClassName="quick-content"
    >
      <Modal.Body className="quick-body">
        <button type="button" className="quick-close" onClick={onHide} aria-label="Close">
          <FiX size={16} />
        </button>

        <Row className="g-4">
          {/* Left: image */}
          <Col md={6}>
            <div className="quick-img">
              <Image src={item.image} alt={item.name} fluid />
            </div>
          </Col>

          {/* Right: details */}
          <Col md={6}>
            <h3 className="product-title">{info.name}</h3>

            <div className="d-flex align-items-center flex-wrap gap-3 mb-3">
              <div>
                <span className="product-price" style={{ fontSize: 22 }}>
                  ${info.price.toFixed(2)}
                </span>
                {oldPrice && (
                  <span className="product-old-price" style={{ fontSize: 17 }}>
                    ${oldPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <div className="product-stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <FaRegStar key={n} size={11} />
                ))}
                <span className="ms-1">( {info.reviews || 20} Reviews )</span>
              </div>
            </div>

            <p className="product-desc" style={{ fontSize: 14 }}>
              {info.description}
            </p>

            {/* Color */}
            <h6 className="option-label">Color</h6>
            <div className="d-flex gap-2 mb-3">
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
              <Button className="btn-pdp-cart" onClick={() => onAddToCart(item, qty)}>
                ADD TO CART
              </Button>
              <Button className="btn-pdp-heart" onClick={() => onWishlist(item)} title="Add to wishlist">
                <FiHeart size={18} />
              </Button>
            </div>

            {/* Share */}
            <div className="d-flex align-items-center gap-4">
              <strong className="text-black">Share:</strong>
              <a href="#" className="share-icon"><FaFacebookF /></a>
              <a href="#" className="share-icon"><FaTwitter /></a>
              <a href="#" className="share-icon"><FaPinterestP /></a>
              <a href="#" className="share-icon"><FaInstagram /></a>
            </div>
          </Col>
        </Row>
      </Modal.Body>
    </Modal>
  );
}

export default QuickViewModal;