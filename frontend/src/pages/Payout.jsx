import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi, mockUsers } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function Payout() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [ekub, setEkub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [payoutMethod, setPayoutMethod] = useState("mobile_money");
  const [accountDetails, setAccountDetails] = useState("");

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

        // Check if it's user's turn
        const currentRecipientId = ekubData.rotationOrder[ekubData.currentRotation];
        const isMyTurn = currentRecipientId === user.id;
        const hasReceived = ekubData.members.find((m) => m.userId === user.id)?.hasReceived;

        if (!isMyTurn || hasReceived) {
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

    if (payoutMethod !== "cash" && !accountDetails.trim()) {
      setError("Please provide account details");
      return;
    }

    setSubmitting(true);

    try {
      const payoutAmount = ekub.contributionAmount * (ekub.currentMembers - 1);
      await mockApi.receivePayout(id, user.id, payoutAmount, payoutMethod, accountDetails);
      alert(`Payout successful! ${payoutAmount.toLocaleString()} ETB has been processed.`);
      nav(`/ekub/${id}`);
    } catch (error) {
      setError(error.message || "Failed to process payout");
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

  const payoutAmount = ekub.contributionAmount * (ekub.currentMembers - 1);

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

        <h1>Receive Payout</h1>
        <p className="muted">It's your turn to receive the Ekub payout!</p>

        <GlassPanel style={{ marginTop: "24px" }}>
          <div style={{ marginBottom: "24px", padding: "16px", background: "rgba(76, 175, 80, 0.1)", borderRadius: "var(--radius)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "var(--muted)" }}>Ekub:</span>
              <strong>{ekub.name}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "var(--muted)" }}>Contribution per member:</span>
              <strong>{ekub.contributionAmount.toLocaleString()} ETB</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "var(--muted)" }}>Number of contributors:</span>
              <strong>{ekub.currentMembers - 1} members</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <span style={{ color: "var(--muted)", fontSize: "18px" }}>Total Payout:</span>
              <strong style={{ fontSize: "28px", color: "#4caf50" }}>
                {payoutAmount.toLocaleString()} ETB
              </strong>
            </div>
          </div>

          {error && (
            <p style={{ color: "#ff6b6b", fontSize: "14px", marginBottom: "12px" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <label>Payout Method</label>
            <select
              value={payoutMethod}
              onChange={(e) => setPayoutMethod(e.target.value)}
              required
            >
              <option value="mobile_money">Mobile Money (M-Pesa, Telebirr, etc.)</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="cash">Cash</option>
            </select>

            {payoutMethod !== "cash" && (
              <>
                <label>
                  {payoutMethod === "mobile_money" ? "Mobile Money Number" : "Bank Account Number"}
                </label>
                <input
                  type="text"
                  value={accountDetails}
                  onChange={(e) => setAccountDetails(e.target.value)}
                  placeholder={payoutMethod === "mobile_money" ? "+251911234567" : "1234567890"}
                  required
                />
              </>
            )}

            {payoutMethod === "cash" && (
              <div style={{ marginTop: "12px", padding: "12px", background: "rgba(255,255,255,0.03)", borderRadius: "var(--radius)" }}>
                <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>
                  Please arrange cash collection with the Ekub administrator.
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
                {submitting ? "Processing..." : `Receive ${payoutAmount.toLocaleString()} ETB`}
              </button>
            </div>
          </form>
        </GlassPanel>
      </div>
    </div>
  );
}

