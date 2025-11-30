import Layout from "../components/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <div className="home">
        <h1>Selamat Datang di MyBlog</h1>
        <p>
          Blog sederhana yang dibuat menggunakan Next.js, Styled JSX, dan
          Markdown.
        </p>

        <Link href="/blog" className="button">
          Mulai Membaca Blog →
        </Link>
      </div>

      <style jsx>{`
        .home {
          text-align: center;
          padding-top: 40px;
        }
        h1 {
          color: #0d1117;
          font-size: 36px;
          margin-bottom: 10px;
        }
        p {
          color: #555;
          font-size: 18px;
          margin-bottom: 30px;
        }
        .button {
          background: #0070f3;
          padding: 12px 22px;
          color: white;
          border-radius: 8px;
          text-decoration: none;
          font-size: 17px;
          transition: 0.2s;
        }
        .button:hover {
          background: #0059c9;
        }
      `}</style>
    </Layout>
  );
}
