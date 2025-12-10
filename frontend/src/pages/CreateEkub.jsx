import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function CreateEkub() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    frequency: "monthly",
    contributionAmount: "",
    totalMembers: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const ekubData = {
        name: formData.name,
        description: formData.description,
        frequency: formData.frequency,
        contributionAmount: parseInt(formData.contributionAmount),
        totalMembers: parseInt(formData.totalMembers),
        startDate: new Date().toISOString().split("T")[0],
        createdBy: user.id,
      };

      const newEkub = await mockApi.createEkub(ekubData);
      nav(`/ekub/${newEkub._id}`);
    } catch (err) {
      setError(err.message || "Failed to create Ekub");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h1>Create New Ekub</h1>
        <p className="muted">Start your own rotating savings group</p>

        <GlassPanel style={{ marginTop: "24px" }}>
          {error && (
            <p style={{ color: "#ff6b6b", fontSize: "14px", marginBottom: "12px" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <label>Ekub Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Family Savings Ekub"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the purpose of this Ekub..."
              rows="4"
              style={{
                width: "100%",
                marginTop: "6px",
                marginBottom: "10px",
                padding: "10px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "var(--text)",
                borderRadius: "var(--radius)",
                fontFamily: "inherit",
                resize: "vertical",
              }}
              required
            />

            <label>Frequency</label>
            <select
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              style={{
                width: "100%",
                marginTop: "6px",
                marginBottom: "10px",
                padding: "10px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "var(--text)",
                borderRadius: "var(--radius)",
                fontFamily: "inherit",
              }}
              required
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>

            <label>Contribution Amount (ETB)</label>
            <input
              type="number"
              name="contributionAmount"
              value={formData.contributionAmount}
              onChange={handleChange}
              placeholder="5000"
              min="1"
              required
            />

            <label>Total Members</label>
            <input
              type="number"
              name="totalMembers"
              value={formData.totalMembers}
              onChange={handleChange}
              placeholder="10"
              min="2"
              max="50"
              required
            />

            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <button
                type="button"
                className="btn ghost"
                onClick={() => nav("/dashboard")}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn"
                disabled={loading}
                style={{ flex: 1 }}
              >
                {loading ? "Creating..." : "Create Ekub"}
              </button>
            </div>
          </form>
        </GlassPanel>
      </div>
    </div>
  );
}