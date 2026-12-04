import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Image, Form, Button, Toast, ToastContainer } from "react-bootstrap";
import {
  FiSearch,
  FiShuffle,
  FiGrid,
  FiList,
  FiChevronLeft,
  FiChevronRight,
  FiCheckCircle,
} from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectWishlist,
  addToCart as addToCartAction,
  addToWishlist as addToWishlistAction,
} from "../store/shopSlice";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import Footer from "../components/Footer";
import QuickViewModal from "../components/QuickViewModal";
import { shopProducts, categories, shopColors, shopSizes, shopTags } from "../data/shopData";

const PER_PAGE = 9;
const PRICE_MAX = 30; // slider ki sabse badi price, zarurat ho to badal do

function Shop() {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlist);
  const addToCart = (product, qty = 1) => dispatch(addToCartAction(product, qty));
  const addToWishlist = (product) => dispatch(addToWishlistAction(product));

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(null);
  const [minP, setMinP] = useState(0);
  const [maxP, setMaxP] = useState(PRICE_MAX);
  const [sort, setSort] = useState("default");
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);
  const [color, setColor] = useState(null);
  const [size, setSize] = useState(null);
  const [tag, setTag] = useState(null);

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

  /* ---------- Filter + sort + pagination ---------- */
  let list = shopProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!category || p.category === category) &&
      p.price >= minP &&
      p.price <= maxP
  );

  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const shown = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goPage = (n) => {
    setPage(n);
    window.scrollTo({ top: 200, behavior: "smooth" });
  };

  /* ---------- Product bar (hover par dikhta hai) ---------- */
  const Bar = ({ item }) => (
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
  );

  const Price = ({ item }) => (
    <div className="p-price">
      ${item.price.toFixed(2)}
      {item.oldPrice && <del>${item.oldPrice.toFixed(2)}</del>}
    </div>
  );

  return (
    <>
      <Header />
      <PageBanner title="Shop" crumb="Shop Left Sidebar" />

      <section className="shop-section">
        <Container>
          <Row className="g-5">
            {/* ================= Left sidebar ================= */}
            <Col lg={3}>
              {/* Search */}
              <div className="side-search">
                <Form.Control
                  type="text"
                  placeholder="Search your keyword..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                />
                <FiSearch className="side-search-icon" size={15} />
              </div>

              {/* Price */}
              <div className="side-block">
                <h6 className="side-title">Price</h6>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-black">Your range:</span>
                  <span className="text-black">
                    ${minP} - ${maxP}
                  </span>
                </div>
                <div className="range-wrap">
                  <div className="range-line" />
                  <div
                    className="range-fill"
                    style={{
                      left: `${(minP / PRICE_MAX) * 100}%`,
                      right: `${100 - (maxP / PRICE_MAX) * 100}%`,
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={PRICE_MAX}
                    value={minP}
                    onChange={(e) => {
                      setMinP(Math.min(Number(e.target.value), maxP - 1));
                      setPage(1);
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={PRICE_MAX}
                    value={maxP}
                    onChange={(e) => {
                      setMaxP(Math.max(Number(e.target.value), minP + 1));
                      setPage(1);
                    }}
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="side-block">
                <h6 className="side-title">Categories</h6>
                <ul className="list-unstyled side-list">
                  {categories.map((c) => (
                    <li
                      key={c}
                      role="button"
                      className={category === c ? "active" : ""}
                      onClick={() => {
                        setCategory(category === c ? null : c);
                        setPage(1);
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Color */}
              <div className="side-block">
                <h6 className="side-title">Color</h6>
                <div className="d-flex gap-2">
                  {shopColors.map((c) => (
                    <span
                      key={c}
                      role="button"
                      className={`color-dot ${color === c ? "active" : ""}`}
                      style={{ backgroundColor: c }}
                      onClick={() => setColor(color === c ? null : c)}
                    />
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="side-block">
                <h6 className="side-title">Size</h6>
                <div className="d-flex gap-4">
                  {shopSizes.map((s) => (
                    <span
                      key={s}
                      role="button"
                      className={`size-opt ${size === s ? "active" : ""}`}
                      onClick={() => setSize(size === s ? null : s)}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="side-block">
                <h6 className="side-title">Tags</h6>
                <div className="side-tags">
                  {shopTags.map((t) => (
                    <span key={t}>
                      <span
                        role="button"
                        className={`side-tag ${tag === t ? "active" : ""}`}
                        onClick={() => setTag(tag === t ? null : t)}
                      >
                        {t}
                      </span>
                      <span className="side-slash"> / </span>
                    </span>
                  ))}
                </div>
              </div>
            </Col>

            {/* ================= Products ================= */}
            <Col lg={9}>
              {/* Top bar */}
              <div className="shop-topbar">
                <span>
                  Showing {shown.length} of {list.length} results
                </span>
                <div className="d-flex align-items-center gap-3">
                  <Form.Select
                    className="sort-select"
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="default">Default sorting</option>
                    <option value="low">Price: low to high</option>
                    <option value="high">Price: high to low</option>
                    <option value="name">Name: A to Z</option>
                  </Form.Select>
                  <button
                    type="button"
                    className={`view-btn ${view === "grid" ? "active" : ""}`}
                    onClick={() => setView("grid")}
                    title="Grid view"
                  >
                    <FiGrid size={18} />
                  </button>
                  <button
                    type="button"
                    className={`view-btn ${view === "list" ? "active" : ""}`}
                    onClick={() => setView("list")}
                    title="List view"
                  >
                    <FiList size={18} />
                  </button>
                </div>
              </div>

              {shown.length === 0 && (
                <p className="text-center py-5 text-black">No products found.</p>
              )}

              {/* Grid view */}
              {view === "grid" && (
                <Row className="g-4">
                  {shown.map((item) => (
                    <Col key={item.id} md={4} sm={6}>
                      <div className="p-card">
                        <div className="p-img">
                          <span className={`p-badge ${item.badge === "HOT" ? "hot" : "sale"}`}>
                            {item.badge}
                          </span>
                          <Link to={`/product/${item.id}`}>
                            <Image src={item.image} alt={item.name} />
                          </Link>
                          <Bar item={item} />
                        </div>
                        <div className="p-info text-center">
                          <Link to={`/product/${item.id}`} className="p-name">
                            {item.name}
                          </Link>
                          <Price item={item} />
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
              )}

              {/* List view */}
              {view === "list" &&
                shown.map((item) => (
                  <div key={item.id} className="p-card shop-list-item">
                    <div className="p-img shop-list-img">
                      <span className={`p-badge ${item.badge === "HOT" ? "hot" : "sale"}`}>
                        {item.badge}
                      </span>
                      <Link to={`/product/${item.id}`}>
                        <Image src={item.image} alt={item.name} />
                      </Link>
                      <Bar item={item} />
                    </div>
                    <div className="shop-list-info">
                      <Link to={`/product/${item.id}`} className="p-name text-start">
                        {item.name}
                      </Link>
                      <Price item={item} />
                      <p className="shop-list-desc">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos repellendus
                        repudiandae incidunt quidem pariatur expedita, quo quis modi tempore non.
                      </p>
                      <Button className="btn-add-cart" onClick={() => handleCart(item)}>
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                ))}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="shop-pagination">
                  <button
                    type="button"
                    disabled={current === 1}
                    onClick={() => goPage(current - 1)}
                    aria-label="Previous page"
                  >
                    <FiChevronLeft size={14} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={current === n ? "active" : ""}
                      onClick={() => goPage(n)}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={current === totalPages}
                    onClick={() => goPage(current + 1)}
                    aria-label="Next page"
                  >
                    <FiChevronRight size={14} />
                  </button>
                </div>
              )}
            </Col>
          </Row>
        </Container>
      </section>

      <Footer />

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
    </>
  );
}

export default Shop;