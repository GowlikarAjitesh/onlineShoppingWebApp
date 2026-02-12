import {
  Navbar,
  Nav,
  Form,
  FormControl,
  Button,
  Dropdown,
} from "react-bootstrap";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
// import { type RootState } from "";
import { type RootState } from "@reduxjs/toolkit/query";
import "./Header.css";
import CartPage from "../../pages/cart/cartPage";
import { Link, Route, Routes} from "react-router-dom";
import Home from "../../pages/home/Home";
import ProductList from "../../pages/productDetails/ProductList";

export default function Header() {
  const count = useSelector((state) =>
    state.cart.items.reduce((acc, item) => acc + item.quantity, 0),
  );

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="px-3">
      {/* Logo */}
      <Navbar.Brand href="#" className="fw-bold fs-4 text-warning">
        amazon
      </Navbar.Brand>

      <Navbar.Toggle />
      <Navbar.Collapse>
        {/* 🔍 Search with Category Dropdown */}
        <Form className="d-flex mx-lg-3 flex-grow-1 search-box">
          <Dropdown>
            <Dropdown.Toggle
              variant="light"
              className="rounded-0 border-end-0 category-dropdown"
            >
              All
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item>All Categories</Dropdown.Item>
              <Dropdown.Item>Mobiles</Dropdown.Item>
              <Dropdown.Item>Electronics</Dropdown.Item>
              <Dropdown.Item>Fashion</Dropdown.Item>
              <Dropdown.Item>Books</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <FormControl
            type="search"
            placeholder="Search Amazon"
            className="rounded-0 border-start-0"
          />

          <Button variant="warning" className="rounded-0">
            <FaSearch />
          </Button>
        </Form>

        {/* Right Menu */}
        <Nav className="ms-auto align-items-center">
          {/* 🔐 Login Dropdown */}
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="dark"
              className="border-0 account-dropdown"
            >
              <small>Hello, Sign in</small>
              <br />
              <strong>Account & Lists</strong>
            </Dropdown.Toggle>

            <Dropdown.Menu className="p-3 login-dropdown">
              <Button variant="warning" className="w-100 mb-2">
                Sign In
              </Button>

              <small className="d-block text-center mb-2">
                New customer? <a href="#">Start here.</a>
              </small>

              <Dropdown.Divider />

              <strong>Your Lists</strong>
              <Dropdown.Item>Your Wishlist</Dropdown.Item>
              <Dropdown.Item>Your Recommendations</Dropdown.Item>

              <Dropdown.Divider />

              <strong>Your Account</strong>
              <Dropdown.Item>Your Orders</Dropdown.Item>
              <Dropdown.Item>Your Prime</Dropdown.Item>
              <Dropdown.Item>Account Settings</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Nav.Link href="#">
            <small>Returns</small>
            <br />
            <strong>& Orders</strong>
          </Nav.Link>
          <Link to="/cart" className="d-flex align-items-center">
            <FaShoppingCart size={22} />
            <span className="ms-1 fw-bold">Cart ({count})</span>
          </Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>

  );
}
