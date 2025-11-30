import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Layout from "../../components/Layout";

export default function BlogPage({ posts }) {
  return (
    <Layout>
      <div className="container">
        <h1 className="title">Blog Posts</h1>

        {posts.length === 0 ? (
          <p>No blog posts found.</p>
        ) : (
          <ul className="postList">
            {posts.map((post) => (
              <li key={post.slug} className="card">
                <Link href={`/blog/${post.slug}`}>
                  <div className="inner">
                    <h2>{post.title}</h2>
                    <p className="date">📅 {post.date}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style jsx>{`
        .container {
          max-width: 850px;
          margin: 0 auto;
          padding: 20px;
        }

        .title {
          text-align: center;
          margin-bottom: 30px;
          font-size: 36px;
          color: #111;
        }

        .postList {
          list-style: none;
          padding: 0;
        }

        .card {
          margin-bottom: 20px;
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
          transition: 0.25s ease;
          cursor: pointer;
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
        }

        .inner h2 {
          margin: 0;
          font-size: 24px;
          color: #0070f3;
        }

        .inner p.date {
          margin-top: 6px;
          color: #555;
          font-size: 15px;
        }

        .card :global(a) {
          text-decoration: none;
        }
      `}</style>
    </Layout>
  );
}

export async function getStaticProps() {
  try {
    const postsDirectory = path.join(process.cwd(), "src", "pages", "posts");

    console.log("🔍 Looking for posts in:", postsDirectory);

    if (!fs.existsSync(postsDirectory)) {
      console.warn("❌ Posts directory not found:", postsDirectory);
      return {
        props: { posts: [] },
      };
    }

    const files = fs.readdirSync(postsDirectory);

    const posts = files
      .filter((filename) => filename.endsWith(".md"))
      .map((filename) => {
        const filePath = path.join(postsDirectory, filename);
        const markdownWithMeta = fs.readFileSync(filePath, "utf-8");
        const { data } = matter(markdownWithMeta);

        return {
          slug: filename.replace(".md", ""),
          title: data.title || "No Title",
          date: data.date || "No Date",
          excerpt: data.excerpt || "",
        };
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    return {
      props: {
        posts: JSON.parse(JSON.stringify(posts)),
      },
    };
  } catch (error) {
    console.error("💥 Error in getStaticProps:", error);
    return {
      props: { posts: [] },
    };
  }
}
