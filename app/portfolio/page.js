export default function Portfolio() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Portfólio</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "20px"
      }}>
        <img src="/fotos/foto1.jpg" />
        <img src="/fotos/foto2.jpg" />
        <img src="/fotos/foto3.jpg" />
      </div>
    </main>
  );
}

