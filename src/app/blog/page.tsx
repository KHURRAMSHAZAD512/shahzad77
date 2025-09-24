export default function BlogPage() {
  return (
    <section style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", color: "#e17055", marginBottom: "20px" }}>📝 Blog Articles</h1>
      <article style={{ marginBottom: "25px" }}>
        <h2 style={{ fontSize: "24px", color: "#2d3436" }}>Top 5 Superfoods for 2025</h2>
        <p style={{ fontSize: "16px", color: "#555" }}>
          Learn which foods can boost your immunity, energy, and overall well-being...
        </p>
      </article>
      <article>
        <h2 style={{ fontSize: "24px", color: "#2d3436" }}>10-Minute Daily Yoga Routine</h2>
        <p style={{ fontSize: "16px", color: "#555" }}>
          A quick yoga guide for beginners to stay flexible and stress-free...
        </p>
      </article>
    </section>
  );
}
