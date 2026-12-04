import { Link } from "react-router-dom";
import { Offcanvas, Image, Button } from "react-bootstrap";
import { FiTrash2, FiX } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCart,
  selectCartTotal,
  removeFromCart as removeFromCartAction,
} from "../store/shopSlice";

function CartSidebar({ show, onHide }) {
  const dispatch = useDispatch();
  const cart = useSelector(selectCart);
  const cartTotal = useSelector(selectCartTotal);
  const removeFromCart = (id) => dispatch(removeFromCartAction(id));

  return (
    <Offcanvas show={show} onHide={onHide} placement="end" className="cart-offcanvas">
      <Offcanvas.Header className="cart-header">
        <Offcanvas.Title className="cart-title">CART</Offcanvas.Title>
        <span className="cart-close" role="button" onClick={onHide}>
          <FiX size={22} />
        </span>
      </Offcanvas.Header>

      <Offcanvas.Body className="cart-body">
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="text-center py-4">Your cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-thumb position-relative">
                  <button
                    type="button"
                    className="cart-trash"
                    title="Remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FiTrash2 size={12} />
                  </button>
                  <Image src={item.image} alt={item.name} width={80} />
                </div>
                <div>
                  <a href="#" className="cart-item-name">{item.name}</a>
                  <div className="cart-item-price">
                    {item.qty} x ${item.price.toFixed(2)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-subtotal">
          <strong>Subtotal:</strong>
          <span>${cartTotal.toFixed(2)}</span>
        </div>

        <div className="d-flex justify-content-between">
          <Button as={Link} to="/cart" onClick={onHide} className="btn-cart-pink">
            VIEW CART
          </Button>
          <Button as={Link} to="/checkout" onClick={onHide} className="btn-cart-gray">CHECKOUT</Button>
        </div>

        <p className="cart-note">Free Shipping on All Orders Over $100!</p>
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default CartSidebar;