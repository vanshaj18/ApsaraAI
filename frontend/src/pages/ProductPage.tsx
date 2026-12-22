import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { productPath, products } from "../data/products";
import ContentPage from "./ContentPage";

const ProductPage: React.FC = () => {
  const { slug = "" } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return <ContentPage eyebrow="Products" title="Product not found" description="That product is not part of the Aika suite." />;
  }

  const others = products.filter((item) => item.slug !== product.slug);

  return (
    <main className="section-padding">
      <section className="container-max">
        <p className="eyebrow mb-4">Products</p>
        <h1 className="text-page mb-5">{product.name}</h1>
        <p className="mb-4 text-card-title">{product.purpose}</p>
        <p className="mb-10 max-w-2xl text-body text-brand-neutral">{product.summary}</p>
        <div className="mb-14 flex flex-wrap gap-3">
          <Link to="/get-started" className="btn-primary no-underline">
            Get started
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/#products" className="btn-secondary no-underline">
            All products
          </Link>
        </div>

        <h2 className="text-section mb-5">Other products</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {others.map((item) => (
            <li key={item.slug}>
              <Link to={productPath(item.slug)} className="card block no-underline">
                <p className="text-meta mb-2">{item.purpose}</p>
                <h3 className="text-card-title mb-2">{item.name}</h3>
                <p className="text-body text-brand-neutral">{item.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default ProductPage;
