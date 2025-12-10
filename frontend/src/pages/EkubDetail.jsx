import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi, mockUsers } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function EkubDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [ekub, setEkub] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadEkub = useCallback(async () => {
    setLoading(true);
    try {
      const ekubData = await mockApi.getEkubById(id);
      if (!ekubData) {
        nav("/");
        return;
      }
      setEkub(ekubData);

      const ekubTransactions = await mockApi.getEkubTransactions(id);
      setTransactions(ekubTransactions);
    } catch (error) {
      console.error("Error loading ekub:", error);
    } finally {
      setLoading(false);
    }
  }, [id, nav]);

  useEffect(() => {
    loadEkub();
  }, [loadEkub, refreshKey]);

  const handleJoin = async () => {
    if (!user) {
      nav("/login");
      return;
    }

    setJoining(true);
    try {
      await mockApi.joinEkub(id, user.id);
      setRefreshKey((prev) => prev + 1); // Trigger reload
    } catch (error) {
      alert(error.message || "Failed to join Ekub");
    } finally {
      setJoining(false);
    }
  };

  const isMember = user && ekub?.members.some((m) => m.userId === user.id);
  const canJoin = user && !isMember && ekub?.currentMembers < ekub?.totalMembers;

  if (loading) {
    return (
      <div className="page center">
        <p className="muted">Loading...</p>
      </div>
    );
  }

  if (!ekub) {
    return (
      <div className="page center">
        <p className="muted">Ekub not found</p>
      </div>
    );
  }

  const getUserName = (userId) => {
    const member = mockUsers.find((u) => u.id === userId);
    return member?.name || "Unknown User";
  };

  return (
    <div className="page">
      <div style={{ marginBottom: "24px" }}>
        <button
          className="btn ghost small"
          onClick={() => nav(-1)}
          style={{ marginBottom: "16px" }}
        >
          ← Back
        </button>
        <h1>{ekub.name}</h1>
        <p className="muted">{ekub.description}</p>
      </div>

      <div className="page grid">
        <section>
          {/* Ekub Info */}
          <GlassPanel style={{ marginBottom: "20px" }}>
            <h2 style={{ marginTop: 0 }}>Ekub Details</h2>
            <div style={{ display: "grid", gap: "12px" }}>
              <div>
                <span style={{ color: "var(--muted)", fontSize: "14px" }}>Frequency:</span>
                <strong style={{ marginLeft: "8px", textTransform: "capitalize" }}>
                  {ekub.frequency}
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--muted)", fontSize: "14px" }}>Contribution:</span>
                <strong style={{ marginLeft: "8px" }}>
                  {ekub.contributionAmount.toLocaleString()} ETB
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--muted)", fontSize: "14px" }}>Members:</span>
                <strong style={{ marginLeft: "8px" }}>
                  {ekub.currentMembers}/{ekub.totalMembers}
                </strong>
              </div>
              <div>
                <span style={{ color: "var(--muted)", fontSize: "14px" }}>Status:</span>
                <span
                  className="badge"
                  style={{
                    marginLeft: "8px",
                    textTransform: "capitalize",
                    background:
                      ekub.status === "active"
                        ? "rgba(76, 175, 80, 0.2)"
                        : "rgba(255, 255, 255, 0.05)",
                    color: ekub.status === "active" ? "#4caf50" : "var(--muted)",
                  }}
                >
                  {ekub.status}
                </span>
              </div>
            </div>

            {canJoin && (
              <button
                className="btn"
                onClick={handleJoin}
                disabled={joining}
                style={{ marginTop: "20px", width: "100%" }}
              >
                {joining ? "Joining..." : "Join This Ekub"}
              </button>
            )}

            {isMember && (
              <div style={{ marginTop: "20px" }}>
                <div style={{ padding: "12px", background: "rgba(217,169,58,0.1)", borderRadius: "var(--radius)", marginBottom: "12px" }}>
                  <p style={{ margin: 0, fontSize: "14px", color: "var(--accent)" }}>
                    ✓ You are a member of this Ekub
                  </p>
                </div>

                {/* Payment/Payout Actions */}
                {(() => {
                  const currentRecipientId = ekub.rotationOrder[ekub.currentRotation];
                  const isMyTurn = currentRecipientId === user.id;
                  const hasReceived = ekub.members.find((m) => m.userId === user.id)?.hasReceived || false;

                  if (isMyTurn && !hasReceived) {
                    return (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <button
                          className="btn"
                          onClick={() => nav(`/ekub/${id}/payout`)}
                          style={{ width: "100%", background: "linear-gradient(180deg, #4caf50, #388e3c)", color: "#fff" }}
                        >
                          Receive Payout ({ekub.contributionAmount * (ekub.currentMembers - 1)} ETB)
                        </button>
                      </div>
                    );
                  } else if (!isMyTurn && !hasReceived) {
                    return (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <button
                          className="btn"
                          onClick={() => nav(`/ekub/${id}/payment`)}
                          style={{ width: "100%" }}
                        >
                          Make Payment ({ekub.contributionAmount.toLocaleString()} ETB)
                        </button>
                      </div>
                    );
                  }
                  return null;
                })()}
              </div>
            )}
          </GlassPanel>

          {/* Rotation Order */}
          <GlassPanel style={{ marginBottom: "20px" }}>
            <h2 style={{ marginTop: 0 }}>Rotation Order</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {ekub.rotationOrder.map((userId, index) => {
                const member = ekub.members.find((m) => m.userId === userId);
                const isCurrent = index === ekub.currentRotation;
                const hasReceived = member?.hasReceived || false;

                return (
                  <div
                    key={userId}
                    style={{
                      padding: "12px",
                      background: isCurrent
                        ? "rgba(217,169,58,0.15)"
                        : "rgba(255,255,255,0.03)",
                      border: isCurrent ? "1px solid var(--accent)" : "1px solid transparent",
                      borderRadius: "var(--radius)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <strong>{getUserName(userId)}</strong>
                      {user?.id === userId && (
                        <span style={{ marginLeft: "8px", fontSize: "12px", color: "var(--muted)" }}>
                          (You)
                        </span>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      {isCurrent && (
                        <span className="badge" style={{ background: "var(--accent)", color: "#0d0d0d" }}>
                          Current
                        </span>
                      )}
                      {hasReceived && !isCurrent && (
                        <span className="badge" style={{ background: "rgba(76, 175, 80, 0.2)", color: "#4caf50" }}>
                          Received
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassPanel>

          {/* Members List */}
          <GlassPanel>
            <h2 style={{ marginTop: 0 }}>Members</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {ekub.members.map((member) => {
                const memberUser = mockUsers.find((u) => u.id === member.userId);
                return (
                  <div
                    key={member.userId}
                    style={{
                      padding: "12px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: "var(--radius)",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <strong>{memberUser?.name || "Unknown User"}</strong>
                      <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "var(--muted)" }}>
                        Joined: {new Date(member.joinedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="badge">Position {member.rotationPosition}</span>
                  </div>
                );
              })}
            </div>
          </GlassPanel>
        </section>

        <aside>
          {/* Recent Transactions */}
          <GlassPanel className="sidebar">
            <h3 style={{ marginTop: 0 }}>Recent Transactions</h3>
            {transactions.length === 0 ? (
              <p className="muted" style={{ fontSize: "14px" }}>
                No transactions yet
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {transactions.slice(0, 5).map((transaction) => (
                  <div
                    key={transaction._id}
                    style={{
                      padding: "10px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: "var(--radius)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                        {transaction.type === "contribution" ? "Contributed" : "Received"}
                      </span>
                      <strong
                        style={{
                          color: transaction.type === "contribution" ? "#ff6b6b" : "#4caf50",
                        }}
                      >
                        {transaction.type === "contribution" ? "-" : "+"}
                        {transaction.amount.toLocaleString()} ETB
                      </strong>
                    </div>
                    <p style={{ margin: 0, fontSize: "11px", color: "var(--muted)" }}>
                      {transaction.userName} • {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
            {isMember && (
              <a
                href="/transactions"
                style={{
                  display: "block",
                  marginTop: "16px",
                  textAlign: "center",
                  color: "var(--accent)",
                  fontSize: "14px",
                }}
              >
                View All Transactions →
              </a>
            )}
          </GlassPanel>
        </aside>
      </div>
    </div>
  );
}