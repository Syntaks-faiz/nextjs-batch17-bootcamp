import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import Layout from "../../components/Layout";

export default function PostPage({ frontmatter, content }) {
  return (
    <Layout>
      <article
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "40px 20px",
          lineHeight: "1.8",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1
          style={{
            fontSize: "2.4rem",
            fontWeight: "700",
            marginBottom: "10px",
            color: "#111",
            textAlign: "center",
          }}
        >
          {frontmatter.title}
        </h1>

        <p
          style={{
            color: "#777",
            fontSize: "0.95rem",
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          🗓 Published on <strong>{frontmatter.date}</strong>
        </p>

        <hr
          style={{
            border: "none",
            borderTop: "1px solid #eee",
            margin: "30px 0",
          }}
        />

        <div
          dangerouslySetInnerHTML={{ __html: content }}
          style={{
            fontSize: "1.05rem",
            color: "#333",
          }}
        />

        <hr
          style={{
            border: "none",
            borderTop: "1px solid #eee",
            margin: "40px 0",
          }}
        />

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <a
            href="/blog"
            style={{
              display: "inline-block",
              padding: "10px 20px",
              backgroundColor: "#111",
              color: "white",
              borderRadius: "6px",
              textDecoration: "none",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = 0.8)}
            onMouseLeave={(e) => (e.target.style.opacity = 1)}
          >
            ← Back to all posts
          </a>
        </div>
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const postsDirectory = path.join(process.cwd(), "src", "pages", "posts");

  if (!fs.existsSync(postsDirectory)) {
    return {
      paths: [],
      fallback: false,
    };
  }

  const files = fs.readdirSync(postsDirectory);

  const paths = files
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => ({
      params: {
        slug: filename.replace(".md", ""),
      },
    }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  try {
    const postsDirectory = path.join(process.cwd(), "src", "pages", "posts");
    const filePath = path.join(postsDirectory, `${params.slug}.md`);

    console.log("📖 Reading post from:", filePath);

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data: frontmatter, content } = matter(fileContent);

    const processedContent = await remark().use(html).process(content);
    const contentHtml = processedContent.toString();

    return {
      props: {
        frontmatter: JSON.parse(JSON.stringify(frontmatter)),
        content: contentHtml,
      },
    };
  } catch (error) {
    console.error("💥 Error loading post:", error);
    return {
      notFound: true,
    };
  }
}
