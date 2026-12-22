import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productPath, products } from "../../data/products";

const Products: React.FC = () => (
  <section className="lp-band lp-band-white" id="products">
    <div className="lp-section lp-shell">
      <div className="lp-head">
        <span className="lp-kicker">Products</span>
        <h2 className="lp-h2">Intelligence for every part of the business.</h2>
        <p className="lp-copy">
          Each Aika product focuses on one kind of intelligence. They share the same company context, permissions, and path from insight to action.
        </p>
      </div>
      <div className="lp-product-grid">
        {products.map((product) => (
          <Link key={product.slug} to={productPath(product.slug)} className="lp-product">
            <small>{product.purpose}</small>
            <h3>{product.name}</h3>
            <p>{product.summary}</p>
            <span className="lp-product-link">
              Explore <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Products;
