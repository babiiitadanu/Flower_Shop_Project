import { useEffect, useRef, useState } from "react";
import { Container, Navbar, Nav, NavDropdown, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { useSelector } from "react-redux";
import {
  selectWishlist,
  selectCartCount,
  selectCartTotal,
} from "../store/shopSlice";
import CartSidebar from "./CartSidebar";

const logo = "https://tunatheme.com/tf/html/fiama-preview/fiama/img/logo.png";
const CLOSE_DELAY = 300; // mouse hatane ke kitni der baad menu band ho (millisecond)

/* Hover karne par dropdown khulta hai, mouse hatane par thodi der baad band hota hai */
function HoverDropdown({ title, children }) {
  const [show, setShow] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const openMenu = () => {
    clearTimeout(timer.current);
    setShow(true);
  };
  const closeMenu = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), CLOSE_DELAY);
  };

  return (
    <NavDropdown
      title={title}
      show={show}
      onMouseEnter={openMenu}
      onMouseLeave={closeMenu}
      onToggle={(next) => {
        clearTimeout(timer.current);
        setShow(next);
      }}
    >
      {children}
    </NavDropdown>
  );
}

/* Dropdown ke andar ka dusra dropdown (Other Pages >>), right side mein khulta hai */
function SubMenu({ title, children }) {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const openSub = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const closeSub = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), CLOSE_DELAY);
  };

  return (
    <div
      className={`submenu-wrap ${open ? "open" : ""}`}
      onMouseEnter={openSub}
      onMouseLeave={closeSub}
    >
      <span
        className="dropdown-item submenu-title"
        role="button"
        onClick={(e) => {
          e.stopPropagation(); // click par poora menu band na ho
          clearTimeout(timer.current);
          setOpen((o) => !o);
        }}
      >
        {title}
      </span>
      {open && <div className="submenu-box">{children}</div>}
    </div>
  );
}

function Header() {
  const wishlist = useSelector(selectWishlist);
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);
  const [showCart, setShowCart] = useState(false);

  return (
    <header>
      {/* ---------- Upar wali line: logo + wishlist + cart ---------- */}
      <div className="header-top">
        <Container className="d-flex align-items-center justify-content-between py-4">
          <Link to="/">
            <img src={logo} alt="Fiama" height="40" />
          </Link>

          <div className="d-flex align-items-center gap-4">
            {/* Wishlist (heart) */}
            <Link
              to="/"
              className="header-icon position-relative"
              title="Wishlist"
            >
              <FiHeart size={26} />
              <Badge pill className="badge-pink">
                {wishlist.length}
              </Badge>
            </Link>

            {/* Cart: click karne par side panel khulta hai */}
            <div
              className="d-flex align-items-center gap-3 cart-trigger"
              role="button"
              onClick={() => setShowCart(true)}
            >
              <span className="header-icon position-relative">
                <FiShoppingBag size={26} />
                <Badge pill className="badge-pink">
                  {cartCount}
                </Badge>
              </span>
              <div className="cart-text">
                <div className="cart-label">YOUR CART</div>
                <div className="cart-price">${cartTotal.toFixed(2)}</div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* ---------- Cart side panel ---------- */}
      <CartSidebar show={showCart} onHide={() => setShowCart(false)} />

      {/* ---------- Neeche wali line: menu ---------- */}
      <Navbar expand="lg" className="header-nav p-0">
        <Container>
          <Navbar.Toggle aria-controls="fiama-nav" className="my-2" />
          <Navbar.Collapse id="fiama-nav" className="justify-content-center">
            <Nav>
              <HoverDropdown title="HOME">
                <NavDropdown.Item as={Link} to="/home-1">
                  Home Style - 01
                </NavDropdown.Item>
                <NavDropdown.Item href="#">Home Style - 02</NavDropdown.Item>
                <NavDropdown.Item href="#">Home Style - 03</NavDropdown.Item>
                <NavDropdown.Item href="#">Home Style - 04</NavDropdown.Item>
              </HoverDropdown>

              <HoverDropdown title="PAGES">
                <NavDropdown.Item href="#">About Us</NavDropdown.Item>
                <NavDropdown.Item href="#">Portfolio</NavDropdown.Item>
                <NavDropdown.Item href="#">FAQ</NavDropdown.Item>
                <NavDropdown.Item href="#">
                  Google Map Locations
                </NavDropdown.Item>
                <NavDropdown.Item href="#">404</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/contact">
                  Contact
                </NavDropdown.Item>
                <NavDropdown.Item href="#">Coming Soon</NavDropdown.Item>
              </HoverDropdown>

              <HoverDropdown title="SHOP">
                <NavDropdown.Item as={Link} to="/shop">
                  Shop
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/shop">
                  Shop Grid
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/shop">
                  Shop Left sidebar
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/shop">
                  Shop right sidebar
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/product/1">
                  Shop details
                </NavDropdown.Item>

                <SubMenu title="Other Pages >>">
                  <NavDropdown.Item as={Link} to="/cart">
                    Cart
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/">
                    Wishlist
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/checkout">
                    Checkout
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/order-tracking">
                    Order Tracking
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/my-account">
                    My Account
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/sign-in">
                    Sign in
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/register">
                    Register
                  </NavDropdown.Item>
                </SubMenu>
              </HoverDropdown>

              <HoverDropdown title="PORTFOLIO">
                <NavDropdown.Item href="#">Portfolio</NavDropdown.Item>
                <NavDropdown.Item href="#">Portfolio - 02</NavDropdown.Item>
                <NavDropdown.Item href="#">Portfolio Details</NavDropdown.Item>
              </HoverDropdown>

              <HoverDropdown title="NEWS">
                <NavDropdown.Item href="#">News</NavDropdown.Item>
                <NavDropdown.Item href="#">News Grid</NavDropdown.Item>
                <NavDropdown.Item href="#">News Left sidebar</NavDropdown.Item>
                <NavDropdown.Item href="#">News Right sidebar</NavDropdown.Item>
                <NavDropdown.Item href="#">News Details</NavDropdown.Item>
              </HoverDropdown>

              <Nav.Link as={Link} to="/contact">
                CONTACT
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;