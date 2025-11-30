import Link from "next/link";

export default function Header() {
  return (
    <>
      <header>
        <div className="container">
          <h2>MyBlog</h2>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/data-fetch">Data Fetch</Link>
            <Link href="/data-fetch-client">Data Fetch Client</Link>
            <Link href="/products">Products</Link>
          </nav>
        </div>
      </header>

      <style jsx>{`
        header {
          background: #0d1117;
          color: white;
          padding: 18px 0;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .container {
          width: 90%;
          max-width: 900px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        nav a {
          color: #c9d1d9;
          text-decoration: none;
          margin-left: 16px;
          font-size: 16px;
          transition: 0.2s ease;
        }
        nav a:hover {
          color: white;
        }
        header nav {
          display: flex;
          gap: 20px;
          align-items: center;
        }
      `}</style>
    </>
  );
}
