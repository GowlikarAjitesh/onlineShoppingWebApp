// components/ProductList.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { type Product } from "../../types/Products";
import { Card, Button, Row, Col, Spinner } from "react-bootstrap";
import { addItem } from "../../store/cartSlice";
import { useDispatch } from "react-redux";
const ProductList: React.FC = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get<Product[]>("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Spinner animation="border" className="m-5" />;
  }

  return (
    <Row className="m-3">
      {products.map((product) => (
        <Col key={product.id} sm={12} md={6} lg={4} className="mb-4">
          <Card>
            <Card.Img
              variant="top"
              src={product.image}
              style={{ height: "250px", objectFit: "contain" }}
            />
            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
              <Card.Text>
                <strong>${product.price}</strong>
              </Card.Text>
              <Card.Text className="text-truncate">
                {product.description}
              </Card.Text>
              <Button
                variant="primary"
                onClick={() => dispatch(addItem({
                  id: ""+product.id,
                  title: product.title,
                  price: product.price,
                  image: product.image

                }))}
                // onClick={() => handleAddToCart(product.id)}
                style={{ margin: "5px" }}
              >
                Add to Cart
              </Button>
              <Button variant="secondary">View Details</Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
