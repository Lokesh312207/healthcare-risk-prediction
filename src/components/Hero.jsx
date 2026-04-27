export default function Hero() {
  return (
    <div className="card">
      <h1>AI-Powered Diabetes Risk Prediction</h1>
      <p>
        Predict diabetes risk early using machine learning and healthcare analytics.
      </p>
      <a href="/predict">
        <button style={{
          padding: "12px 24px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px"
        }}>
          Assess Risk Now
        </button>
      </a>
    </div>
  );
}
