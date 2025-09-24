export default function HomePage() {
  return (
    <section style={{ textAlign: "center", padding: "50px 20px" }}>
      <img
        src="/khurram.jpg"
        alt="Healthy Living"
        style={{ width: "20%", maxHeight: "480px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
      />
      <h1 style={{ fontSize: "42px", margin: "30px 0 15px", color: "#2d3436" }}>
        🌟 Welcome to Healthy Lifestyle
      </h1>
      <p style={{ fontSize: "20px", maxWidth: "750px", margin: "0 auto", color: "#555" }}>
        Discover tips on fitness, nutrition, and mindfulness to build a better you.  
        Live healthy, live happy!
      </p>
    </section>
  );
}
