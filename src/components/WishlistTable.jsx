import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Table, Image, Button, Toast, ToastContainer } from "react-bootstrap";
import { FiCheckCircle } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  selectWishlist,
  removeFromWishlist as removeFromWishlistAction,
  addToCart as addToCartAction,
} from "../store/shopSlice";

function WishlistTable() {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlist);
  const removeFromWishlist = (id) => dispatch(removeFromWishlistAction(id));
  const addToCart = (product, qty = 1) => dispatch(addToCartAction(product, qty));

  const [toast, setToast] = useState({ show: false, name: "", key: 0 });

  const handleAdd = (item) => {
    addToCart(item);
    // key badalne se har click par naya notification dikhta hai
    setToast({ show: true, name: item.name, key: Date.now() });
  };

  return (
    <section className="wishlist-section">
      <Container>
        {wishlist.length === 0 ? (
          <h4 className="text-center py-5">Your wishlist is empty</h4>
        ) : (
          <Table responsive className="wishlist-table">
            <tbody>
              {wishlist.map((item) => (
                <tr key={item.id}>
                  <td className="text-center">
                    <span
                      className="remove-x"
                      role="button"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      x
                    </span>
                  </td>
                  <td className="text-center">
                    <Link to={`/product/${item.id}`}>
                      <Image src={item.image} alt={item.name} width={100} />
                    </Link>
                  </td>
                  <td className="text-center">
                    <Link to={`/product/${item.id}`} className="wish-name">
                      {item.name}
                    </Link>
                  </td>
                  <td className="text-center">${item.price.toFixed(2)}</td>
                  <td className="text-center">{item.stock}</td>
                  <td className="text-center">
                    <Button className="btn-add-cart" onClick={() => handleAdd(item)}>
                      Add to Cart
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>

      {/* ---------- Add to Cart notification ---------- */}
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
              <strong>Added to cart!</strong>
              <div>{toast.name} has been added to your cart.</div>
            </div>
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </section>
  );
}

export default WishlistTable;