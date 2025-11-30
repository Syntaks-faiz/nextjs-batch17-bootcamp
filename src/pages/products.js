import { useEffect, useState, useMemo } from "react";
import Layout from "../components/Layout";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("none");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/products?limit=100");
        const json = await res.json();
        if (!cancelled) {
          setProducts(Array.isArray(json.products) ? json.products : []);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  const displayed = useMemo(() => {
    let filtered = products.slice();

    if (search.trim() !== "") {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter((p) => {
        return (
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          String(p.id).includes(q)
        );
      });
    }

    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (sort === "price-asc") {
      filtered = filtered.slice().sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      filtered = filtered.slice().sort((a, b) => b.price - a.price);
    } else if (sort === "rating-desc") {
      filtered = filtered.slice().sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [products, search, category, sort]);

  if (loading) {
    return (
      <Layout>
        <div
          style={{ maxWidth: 1000, margin: "40px auto", textAlign: "center" }}
        >
          <h2>Loading products...</h2>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ maxWidth: 1200, margin: "20px auto", padding: 20 }}>
        <h1>Products</h1>
        <p style={{ color: "#666" }}>
          Data dari <code>dummyjson.com</code>. Search, filter dan sort tanpa
          memicu render berlebih.
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            marginTop: 16,
            marginBottom: 18,
            alignItems: "center",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product title / description..."
            style={{
              padding: "8px 12px",
              minWidth: 240,
              borderRadius: 8,
              border: "1px solid #ddd",
            }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid #ddd",
            }}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              border: "1px solid #ddd",
            }}
          >
            <option value="none">No sorting</option>
            <option value="price-asc">Price ↑</option>
            <option value="price-desc">Price ↓</option>
            <option value="rating-desc">Rating ↓</option>
          </select>
          <div style={{ marginLeft: "auto", color: "#444" }}>
            Results: <strong>{displayed.length}</strong>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 18,
          }}
        >
          {displayed.map((p) => (
            <div
              key={p.id}
              style={{
                background: "#fff",
                border: "1px solid #eee",
                borderRadius: 10,
                padding: 12,
                boxShadow: "0 3px 8px rgba(0,0,0,0.04)",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 150,
                  overflow: "hidden",
                  borderRadius: 8,
                }}
              >
                <image
                  src={p.thumbnail}
                  alt={p.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div style={{ flex: 1 }}>
                <h3 style={{ margin: "8px 0 4px", fontSize: 16 }}>{p.title}</h3>
                <p style={{ margin: 0, color: "#666", fontSize: 13 }}>
                  {p.category} • ⭐ {p.rating}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ fontWeight: "700" }}>${p.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
