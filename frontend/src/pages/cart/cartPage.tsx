import React, { useState } from "react";
import { Container, Row, Col, Button, Card, ListGroup } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem, reduceItem } from "../../store/cartSlice";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

// const initialCart: CartItem[] = [
// ];

const CartPage: React.FC = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) =>
    state.cart.items
);
  // setCart(count);
  // const updateQuantity = (id: number, delta: number) => {
  //   setCart((prev) =>
  //     prev.map((item) =>
  //       item.id === id
  //         ? { ...item, quantity: Math.max(1, item.quantity + delta) }
  //         : item
  //     )
  //   );
  // };

  // const removeItem = (id: number) => {
  //   setCart((prev) => prev.filter((item) => item.id !== id));
  // };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center">Your Shopping Cart</h2>
      <Row>
        <Col md={8}>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map((item) => (
              <Card key={item.id} className="mb-3 shadow-sm">
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={2}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="img-fluid rounded"
                      />
                    </Col>
                    <Col md={4}>
                      <h5>{item.title}</h5>
                      <p className="text-muted">${item.price.toFixed(2)}</p>
                    </Col>
                    <Col md={3} className="d-flex align-items-center">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => dispatch(reduceItem(item))}
                      >
                        -
                      </Button>
                      <span className="mx-2">{item.quantity}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => dispatch(addItem(item))}
                      >
                        +
                      </Button>
                    </Col>
                    <Col md={2}>
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </Col>
                    <Col md={1}>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => dispatch(removeItem(item))}
                      >
                        ✕
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Header>
              <h5>Order Summary</h5>
            </Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <Row>
                  <Col>Subtotal</Col>
                  <Col className="text-end">${total.toFixed(2)}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col className="text-end">$10.00</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Total</Col>
                  <Col className="text-end">
                    <strong>${(total + 10).toFixed(2)}</strong>
                  </Col>
                </Row>
              </ListGroup.Item>
            </ListGroup>
            <Card.Footer>
              <Button variant="primary" className="w-100">
                Proceed to Checkout
              </Button>
            </Card.Footer>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage;