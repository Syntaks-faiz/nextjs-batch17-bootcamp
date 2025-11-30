import Layout from "../components/Layout";

export default function DataFetchPage({ posts }) {
  return (
    <Layout>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1>Data Fetching (SSR)</h1>
        <p style={{ color: "#666" }}>
          Data ini diambil dari server setiap kali halaman diakses.
        </p>

        <ul style={{ marginTop: "20px", lineHeight: "1.6" }}>
          {posts.map((post) => (
            <li key={post.id} style={{ marginBottom: "15px" }}>
              <strong>{post.title}</strong>
              <p style={{ color: "#666" }}>{post.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );
  const posts = await res.json();

  return {
    props: {
      posts,
    },
  };
}
