import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, ListGroup, Table, Form, Button, Alert } from "react-bootstrap";
import {
  FaHome,
  FaFileAlt,
  FaArrowDown,
  FaMapMarkerAlt,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { selectOrders } from "../store/shopSlice";
import Header from "../components/Header";
import PageBanner from "../components/PageBanner";
import BrandLogos from "../components/BrandLogos";
import Footer from "../components/Footer";

const tabs = [
  { key: "dashboard", label: "Dashboard", icon: FaHome },
  { key: "orders", label: "Orders", icon: FaFileAlt },
  { key: "downloads", label: "Downloads", icon: FaArrowDown },
  { key: "address", label: "address", icon: FaMapMarkerAlt },
  { key: "details", label: "Account Details", icon: FaUser },
  { key: "logout", label: "Logout", icon: FaSignOutAlt },
];

const stepNames = ["Order Placed", "Processing", "Shipped", "Out for Delivery", "Delivered"];

const downloadList = [
  { name: "Flower Care Guide (PDF)", date: "Nov 22, 2027", expire: "Yes" },
  { name: "Bouquet Ideas Catalog (PDF)", date: "Nov 10, 2027", expire: "Yes" },
  { name: "Seasonal Flower Calendar (PDF)", date: "Nov 12, 2027", expire: "Yes" },
];

const money = (n) => `$${n.toFixed(2)}`;

/* ---------- Dashboard ---------- */
function Dashboard({ user, onLogout }) {
  return (
    <>
      <div className="bg-light p-3 mb-3 text-dark">
        Hello <strong>{user.displayName}</strong> (not <strong>{user.displayName}</strong>?{" "}
        <a
          href="#"
          className="small text-dark"
          onClick={(e) => {
            e.preventDefault();
            onLogout();
          }}
        >
          Log out
        </a>{" "}
        )
      </div>
      <div className="bg-light p-3 text-dark">
        From your account dashboard you can view your recent orders, manage your shipping and billing
        addresses, and edit your password and account details.
      </div>
    </>
  );
}

/* ---------- Orders ---------- */
function Orders() {
  const orders = useSelector(selectOrders);

  return (
    <Table responsive className="align-middle text-dark">
      <thead>
        <tr>
          <th>Order</th>
          <th>Date</th>
          <th>Status</th>
          <th>Total</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.number}>
            <td>{order.number}</td>
            <td>{order.date}</td>
            <td>{stepNames[order.step]}</td>
            <td>{money(order.total)}</td>
            <td>
              <Link to="/order-tracking" className="text-dark text-decoration-none">
                View
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ---------- Downloads ---------- */
function Downloads() {
  const [msg, setMsg] = useState("");

  return (
    <>
      {msg && (
        <Alert variant="info" dismissible onClose={() => setMsg("")}>
          "{msg}" is not available to download in this demo.
        </Alert>
      )}
      <Table responsive className="align-middle text-dark">
        <thead>
          <tr>
            <th>Product</th>
            <th>Date</th>
            <th>Expire</th>
            <th>Download</th>
          </tr>
        </thead>
        <tbody>
          {downloadList.map((item) => (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td>{item.date}</td>
              <td>{item.expire}</td>
              <td>
                <a
                  href="#"
                  className="text-dark text-decoration-none"
                  onClick={(e) => {
                    e.preventDefault();
                    setMsg(item.name);
                  }}
                >
                  Download File
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

/* ---------- Ek address (Billing ya Shipping) ---------- */
function AddressCard({ title }) {
  const [data, setData] = useState({
    name: "Alex Tuntuni",
    street: "1355 Market St, Suite 900",
    city: "San Francisco, CA 94103",
    mobile: "(123) 456-7890",
  });
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(data);

  const startEdit = (e) => {
    e.preventDefault();
    setDraft(data);
    setEditing(true);
  };

  const save = () => {
    setData(draft);
    setEditing(false);
  };

  return (
    <>
      <h5 className="fw-normal text-dark mb-3">
        {title}{" "}
        {!editing && (
          <a href="#" className="small text-dark text-decoration-none" onClick={startEdit}>
            edit
          </a>
        )}
      </h5>

      {editing ? (
        <>
          {[
            ["name", "Name"],
            ["street", "Street address"],
            ["city", "City, State, Zip"],
            ["mobile", "Mobile"],
          ].map(([key, label]) => (
            <Form.Control
              key={key}
              className="co-field mb-2"
              placeholder={label}
              value={draft[key]}
              onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
            />
          ))}
          <div className="d-flex gap-2 mt-2">
            <Button className="btn-place btn-sm" onClick={save}>
              Save
            </Button>
            <Button variant="outline-secondary" size="sm" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
        </>
      ) : (
        <div className="small text-dark">
          <p className="mb-4">{data.name}</p>
          <p className="mb-4">
            {data.street}
            <br />
            {data.city}
          </p>
          <p className="mb-0">Mobile: {data.mobile}</p>
        </div>
      )}
    </>
  );
}

/* ---------- Address tab ---------- */
function Address() {
  return (
    <>
      <div className="bg-light p-3 mb-4 text-dark small">
        The following addresses will be used on the checkout page by default.
      </div>
      <Row className="g-4">
        <Col md={6}>
          <AddressCard title="Billing Address" />
        </Col>
        <Col md={6}>
          <AddressCard title="Shipping Address" />
        </Col>
      </Row>
    </>
  );
}

/* ---------- Account Details tab ---------- */
function AccountDetails({ user, setUser }) {
  const [form, setForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    displayName: user.displayName,
    email: user.email,
  });
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const [alert, setAlert] = useState({ variant: "", text: "" });

  const handleSave = () => {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!form.displayName.trim() || !emailOk) {
      setAlert({ variant: "danger", text: "Please enter a display name and a valid email." });
      return;
    }

    const wantsPasswordChange = pwd.current || pwd.next || pwd.confirm;
    if (wantsPasswordChange) {
      if (!pwd.current) {
        setAlert({ variant: "danger", text: "Please enter your current password." });
        return;
      }
      if (pwd.next.length < 6) {
        setAlert({ variant: "danger", text: "New password must be at least 6 characters." });
        return;
      }
      if (pwd.next !== pwd.confirm) {
        setAlert({ variant: "danger", text: "New password and confirm password do not match." });
        return;
      }
    }

    setUser({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      displayName: form.displayName.trim(),
      email: form.email.trim(),
    });
    setPwd({ current: "", next: "", confirm: "" });
    setAlert({ variant: "success", text: "Your account details have been saved." });
  };

  return (
    <>
      <div className="bg-light p-3 mb-4 text-dark small">
        The following addresses will be used on the checkout page by default.
      </div>

      <Row className="g-4">
        <Col md={6}>
          <Form.Label className="text-secondary">First name:</Form.Label>
          <Form.Control
            className="co-field"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
        </Col>
        <Col md={6}>
          <Form.Label className="text-secondary">Last name:</Form.Label>
          <Form.Control
            className="co-field"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </Col>
        <Col md={6}>
          <Form.Label className="text-secondary">Display Name:</Form.Label>
          <Form.Control
            className="co-field"
            value={form.displayName}
            onChange={(e) => setForm({ ...form, displayName: e.target.value })}
          />
        </Col>
        <Col md={6}>
          <Form.Label className="text-secondary">Display Email:</Form.Label>
          <Form.Control
            className="co-field"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </Col>
      </Row>

      <div className="border p-4 mt-5">
        <h6 className="text-uppercase fw-normal text-dark mb-3">Password Change</h6>

        <Form.Label className="text-secondary small">
          Current password (leave blank to leave unchanged):
        </Form.Label>
        <Form.Control
          className="co-field mb-4"
          type="password"
          value={pwd.current}
          onChange={(e) => setPwd({ ...pwd, current: e.target.value })}
        />

        <Form.Label className="text-secondary small">
          New password (leave blank to leave unchanged):
        </Form.Label>
        <Form.Control
          className="co-field mb-4"
          type="password"
          value={pwd.next}
          onChange={(e) => setPwd({ ...pwd, next: e.target.value })}
        />

        <Form.Label className="text-secondary small">Confirm new password:</Form.Label>
        <Form.Control
          className="co-field"
          type="password"
          value={pwd.confirm}
          onChange={(e) => setPwd({ ...pwd, confirm: e.target.value })}
        />
      </div>

      {alert.text && (
        <Alert variant={alert.variant} className="mt-4 mb-0">
          {alert.text}
        </Alert>
      )}

      <Button className="btn-place mt-4" onClick={handleSave}>
        SAVE CHANGES
      </Button>
    </>
  );
}

/* ---------- Poora My Account page ---------- */
function MyAccount() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("dashboard");
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    displayName: "Ethan",
    email: "example@example.com",
  });

  const logout = () => navigate("/sign-in");

  const handleTab = (key) => {
    if (key === "logout") {
      logout();
      return;
    }
    setTab(key);
  };

  return (
    <>
      <Header />
      <PageBanner title="My Account" />

      <section className="py-5 my-4">
        <Container>
          <Row className="g-5 justify-content-center">
            {/* Left sidebar */}
            <Col md={4} lg={3}>
              <ListGroup className="rounded-0">
                {tabs.map((t) => (
                  <ListGroup.Item
                    key={t.key}
                    action
                    onClick={() => handleTab(t.key)}
                    className={`d-flex justify-content-between align-items-center rounded-0 py-3 px-4 ${
                      tab === t.key ? "bg-dark text-white border-dark" : "text-secondary"
                    }`}
                  >
                    {t.label}
                    <t.icon size={12} />
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>

            {/* Right content */}
            <Col md={8} lg={7}>
              {tab === "dashboard" && <Dashboard user={user} onLogout={logout} />}
              {tab === "orders" && <Orders />}
              {tab === "downloads" && <Downloads />}
              {tab === "address" && <Address />}
              {tab === "details" && <AccountDetails user={user} setUser={setUser} />}
            </Col>
          </Row>
        </Container>
      </section>

      <BrandLogos />
      <Footer />
    </>
  );
}

export default MyAccount;