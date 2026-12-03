import { useState } from "react";
import { Row, Col, Image, Form, Button } from "react-bootstrap";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaPencilAlt,
  FaUser,
  FaEnvelope,
  FaGlobe,
} from "react-icons/fa";

const text =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus, omnis fugit corporis iste magnam ratione.";

/* Photos ke liye abhi online avatar links hain, baad mein apni images laga sakti ho */
const initialReviews = [
  { id: 1, name: "Adam Smit", date: "September 3, 2027", rating: 3.5, avatar: "https://i.pravatar.cc/150?img=12", text },
  { id: 2, name: "Adam Smit", date: "September 2, 2027", rating: 3.5, avatar: "https://i.pravatar.cc/150?img=15", text },
  { id: 3, name: "Adam Smit", date: "September 2, 2027", rating: 3.5, avatar: "https://i.pravatar.cc/150?img=33", text },
];

function Stars({ value, size = 13 }) {
  return [1, 2, 3, 4, 5].map((n) =>
    value >= n ? (
      <FaStar key={n} size={size} />
    ) : value >= n - 0.5 ? (
      <FaStarHalfAlt key={n} size={size} />
    ) : (
      <FaRegStar key={n} size={size} />
    )
  );
}

function ReviewsTab() {
  const [reviews, setReviews] = useState(initialReviews);
  const [rating, setRating] = useState(4);
  const [form, setForm] = useState({ comment: "", name: "", email: "", website: "" });
  const [saveInfo, setSaveInfo] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.comment.trim() || !form.name.trim()) {
      setError("Please enter your comment and your name.");
      setSuccess(false);
      return;
    }

    const date = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    setReviews([
      { id: Date.now(), name: form.name.trim(), date, rating, avatar: "", text: form.comment.trim() },
      ...reviews,
    ]);

    setForm(
      saveInfo
        ? { ...form, comment: "" }
        : { comment: "", name: "", email: "", website: "" }
    );
    setError("");
    setSuccess(true);
  };

  return (
    <Row className="g-5 review-tab text-start">
      {/* ---------- Reviews list ---------- */}
      <Col lg={7}>
        {reviews.map((r) => (
          <div key={r.id} className="review-item">
            {r.avatar ? (
              <Image src={r.avatar} roundedCircle className="review-avatar" alt={r.name} />
            ) : (
              <div className="review-avatar review-avatar-letter">
                {r.name.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="review-card">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-stars">
                    <Stars value={r.rating} />
                  </div>
                </div>
                <span className="review-date">{r.date}</span>
              </div>
              <p className="review-text">{r.text}</p>
            </div>
          </div>
        ))}
      </Col>

      {/* ---------- Add a review ---------- */}
      <Col lg={5}>
        <div className="tab-heading">Add a Review</div>

        <div className="d-flex align-items-center gap-3 mb-4 mt-4">
          <strong className="text-black">Your Ratings:</strong>
          <span className="rating-input">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} role="button" onClick={() => setRating(n)}>
                {rating >= n ? <FaStar size={13} /> : <FaRegStar size={13} />}
              </span>
            ))}
          </span>
        </div>

        <Form onSubmit={handleSubmit} noValidate>
          <div className="field-wrap">
            <Form.Control
              as="textarea"
              rows={5}
              name="comment"
              placeholder="Type your comments...."
              value={form.comment}
              onChange={handleChange}
              className="review-field"
            />
            <FaPencilAlt className="field-icon field-icon-top" size={13} />
          </div>

          <div className="field-wrap">
            <Form.Control
              type="text"
              name="name"
              placeholder="Type your name...."
              value={form.name}
              onChange={handleChange}
              className="review-field"
            />
            <FaUser className="field-icon" size={13} />
          </div>

          <div className="field-wrap">
            <Form.Control
              type="email"
              name="email"
              placeholder="Type your email...."
              value={form.email}
              onChange={handleChange}
              className="review-field"
            />
            <FaEnvelope className="field-icon" size={13} />
          </div>

          <div className="field-wrap">
            <Form.Control
              type="text"
              name="website"
              placeholder="Type your website...."
              value={form.website}
              onChange={handleChange}
              className="review-field"
            />
            <FaGlobe className="field-icon" size={13} />
          </div>

          <Form.Check
            type="checkbox"
            id="save-info"
            className="save-check"
            checked={saveInfo}
            onChange={(e) => setSaveInfo(e.target.checked)}
            label="Save my name, email, and website in this browser for the next time I comment."
          />

          {error && <div className="review-error">{error}</div>}
          {success && <div className="review-success">Thank you! Your review has been added.</div>}

          <Button type="submit" className="btn-review-submit">
            SUBMIT
          </Button>
        </Form>
      </Col>
    </Row>
  );
}

export default ReviewsTab;