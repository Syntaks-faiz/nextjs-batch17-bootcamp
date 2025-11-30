import { useEffect, useState } from "react";
import Layout from "../components/Layout";

export default function DataFetchClient() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  return (
    <Layout>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1>Data Fetching (Client-Side)</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul style={{ marginTop: "20px", lineHeight: "1.6" }}>
            {posts.map((post) => (
              <li key={post.id} style={{ marginBottom: "15px" }}>
                <strong>{post.title}</strong>
                <p style={{ color: "#777" }}>{post.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
}
