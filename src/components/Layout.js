import Header from "./Header";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>

      <style jsx>{`
        main {
          width: 90%;
          max-width: 900px;
          margin: 30px auto;
          padding: 20px;
        }
      `}</style>
    </>
  );
}
