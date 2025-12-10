import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi, mockUsers } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function Payment() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [ekub, setEkub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("mobile_money");

  useEffect(() => {
    if (!user) {
      nav("/login");
      return;
    }

    const loadEkub = async () => {
      setLoading(true);
      try {
        const ekubData = await mockApi.getEkubById(id);
        if (!ekubData) {
          nav("/");
          return;
        }

        // Check if user is a member
        const isMember = ekubData.members.some((m) => m.userId === user.id);
        if (!isMember) {
          nav(`/ekub/${id}`);
          return;
        }

        setEkub(ekubData);
      } catch (error) {
        console.error("Error loading ekub:", error);
        nav("/");
      } finally {
        setLoading(false);
      }
    };

    loadEkub();
  }, [id, user, nav]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await mockApi.makePayment(id, user.id, ekub.contributionAmount, paymentMethod);
      alert("Payment successful! Your contribution has been recorded.");
      nav(`/ekub/${id}`);
    } catch (error) {
      setError(error.message || "Failed to process payment");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page center">
        <p className="muted">Loading...</p>
      </div>
    );
  }

  if (!ekub) {
    return null;
  }

  return (
    <div className="page">
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <button
          className="btn ghost small"
          onClick={() => nav(`/ekub/${id}`)}
          style={{ marginBottom: "16px" }}
        >
          ← Back
        </button>

        <h1>Make Payment</h1>
        <p className="muted">Pay your contribution for {ekub.name}</p>

        <GlassPanel style={{ marginTop: "24px" }}>
          <div style={{ marginBottom: "24px", padding: "16px", background: "rgba(217,169,58,0.1)", borderRadius: "var(--radius)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "var(--muted)" }}>Ekub:</span>
              <strong>{ekub.name}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "var(--muted)" }}>Frequency:</span>
              <strong style={{ textTransform: "capitalize" }}>{ekub.frequency}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>Amount:</span>
              <strong style={{ fontSize: "20px", color: "var(--accent)" }}>
                {ekub.contributionAmount.toLocaleString()} ETB
              </strong>
            </div>
          </div>

          {error && (
            <p style={{ color: "#ff6b6b", fontSize: "14px", marginBottom: "12px" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <label>Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              required
            >
              <option value="mobile_money">Mobile Money (M-Pesa, Telebirr, etc.)</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="cash">Cash</option>
            </select>

            {paymentMethod === "mobile_money" && (
              <div style={{ marginTop: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius)" }}>
                <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>
                  Please send {ekub.contributionAmount.toLocaleString()} ETB to the Ekub administrator.
                </p>
              </div>
            )}

            {paymentMethod === "bank_transfer" && (
              <div style={{ marginTop: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius)" }}>
                <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>
                  Bank Account: 1234567890<br />
                  Bank Name: Commercial Bank of Ethiopia
                </p>
              </div>
            )}

            {paymentMethod === "cash" && (
              <div style={{ marginTop: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius)" }}>
                <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>
                  Please arrange cash payment with the Ekub administrator.
                </p>
              </div>
            )}

            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <button
                type="button"
                className="btn ghost"
                onClick={() => nav(`/ekub/${id}`)}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn"
                disabled={submitting}
                style={{ flex: 1 }}
              >
                {submitting ? "Processing..." : `Pay ${ekub.contributionAmount.toLocaleString()} ETB`}
              </button>
            </div>
          </form>
        </GlassPanel>
      </div>
    </div>
  );
}

