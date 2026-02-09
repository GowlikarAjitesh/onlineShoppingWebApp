import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAxios } from "../../components/common/customHooks";
import axios from "axios";

const LoginPage = () => {
  const [data1, setData1] = useState<any>([]);
  const [error1, setError1] = useState<string>("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);          

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    console.log("Login submitted:", { email, password });
    axios.get("https://fakestoreapi.com/products").then((res)=> setData1(res.data)).catch((err)=>setError1('Error' + err.message()));
    console.log("this is data1: ", data1);
    console.log("This is err1: ", error1);
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">ShopEase</h2>
          <p className="text-muted">Sign in to continue shopping</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 fw-semibold">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {error && <p className="text-danger mt-2">{error}</p>}
        {data && <p className="text-success mt-2">Login successful!</p>}
      </div>
    </div>
  );
};

export default LoginPage;
