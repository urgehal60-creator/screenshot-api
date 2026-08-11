import Link from "next/link";

export default function Home() {
  return (
    <div style={{ fontFamily: "var(--font-geist-sans)", padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Screenshot API</h1>
      <p style={{ fontSize: "1.2rem", color: "#666", marginBottom: "2rem" }}>
        Capture any webpage as an image. Fast, reliable, easy to integrate.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
        <div style={{ padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>Free</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>$0</p>
          <p>100 screenshots/month</p>
        </div>
        <div style={{ padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px", background: "#f9f9f9" }}>
          <h3>Starter</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>$9/mo</p>
          <p>2,000 screenshots/month</p>
        </div>
        <div style={{ padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>Pro</h3>
          <p style={{ fontSize: "2rem", fontWeight: "bold" }}>$29/mo</p>
          <p>10,000 screenshots/month</p>
        </div>
      </div>

      <h2 style={{ marginBottom: "1rem" }}>Quick Start</h2>
      <pre style={{ background: "#f4f4f4", padding: "1rem", borderRadius: "8px", overflow: "auto", marginBottom: "2rem" }}>
{`# 1. Get your API key
curl -X POST https://your-app.vercel.app/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"email": "you@example.com"}'

# 2. Take a screenshot
curl -X POST https://your-app.vercel.app/api/screenshot \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"url": "https://example.com", "width": 1280, "height": 720}'`}
      </pre>

      <h2 style={{ marginBottom: "1rem" }}>API Reference</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "2rem" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #ddd", textAlign: "left" }}>
            <th style={{ padding: "0.5rem" }}>Endpoint</th>
            <th style={{ padding: "0.5rem" }}>Method</th>
            <th style={{ padding: "0.5rem" }}>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "0.5rem" }}>/api/auth/register</td>
            <td style={{ padding: "0.5rem" }}>POST</td>
            <td style={{ padding: "0.5rem" }}>Get an API key</td>
          </tr>
          <tr style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "0.5rem" }}>/api/screenshot</td>
            <td style={{ padding: "0.5rem" }}>POST</td>
            <td style={{ padding: "0.5rem" }}>Take a screenshot</td>
          </tr>
          <tr style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "0.5rem" }}>/api/usage</td>
            <td style={{ padding: "0.5rem" }}>GET</td>
            <td style={{ padding: "0.5rem" }}>Check usage</td>
          </tr>
          <tr style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "0.5rem" }}>/api/health</td>
            <td style={{ padding: "0.5rem" }}>GET</td>
            <td style={{ padding: "0.5rem" }}>Health check</td>
          </tr>
        </tbody>
      </table>

      <h2 style={{ marginBottom: "1rem" }}>Parameters</h2>
      <ul style={{ lineHeight: "1.8" }}>
        <li><code>url</code> (required) - URL to capture</li>
        <li><code>width</code> - Viewport width (320-3840, default: 1280)</li>
        <li><code>height</code> - Viewport height (240-2160, default: 720)</li>
        <li><code>fullPage</code> - Capture full page (default: false)</li>
        <li><code>format</code> - Output format: png, jpg (default: png)</li>
        <li><code>waitFor</code> - Wait time in ms before capture (max: 10000)</li>
      </ul>
    </div>
  );
}
