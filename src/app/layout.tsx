import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Healthy Lifestyle",
  description: "Wellness, fitness, and healthy living tips",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f4f9f4" }}>
        {/* Navbar */}
        <header style={{ background: "linear-gradient(90deg,#00b894,#0984e3)", padding: "20px", color: "white", boxShadow: "0 3px 6px rgba(0,0,0,0.2)" }}>
          <nav style={{ display: "flex", justifyContent: "center", gap: "30px", fontWeight: "600", fontSize: "18px" }}>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        {/* Footer */}
        <footer style={{ background: "#2d3436", color: "white", padding: "20px", textAlign: "center", marginTop: "40px" }}>
          🌿 Healthy Lifestyle © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
