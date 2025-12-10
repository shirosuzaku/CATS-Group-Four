import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi } from "@/services/mockData.js";
import EkubCard from "@/components/EkubCard.jsx";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function JoinEkub() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [ekubs, setEkubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(null);

  useEffect(() => {
    const loadEkubs = async () => {
      setLoading(true);
      try {
        const allEkubs = await mockApi.getEkubs();
        // Filter out ekubs user is already a member of
        const availableEkubs = user
          ? allEkubs.filter(
              (ekub) =>
                !ekub.members.some((m) => m.userId === user.id) &&
                ekub.currentMembers < ekub.totalMembers
            )
          : allEkubs;
        setEkubs(availableEkubs);
      } catch (error) {
        console.error("Error loading ekubs:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEkubs();
  }, [user]);

  const handleJoin = async (ekubId) => {
    if (!user) {
      nav("/login");
      return;
    }

    setJoining(ekubId);
    try {
      await mockApi.joinEkub(ekubId, user.id);
      nav(`/ekub/${ekubId}`);
    } catch (error) {
      alert(error.message || "Failed to join Ekub");
    } finally {
      setJoining(null);
    }
  };

  if (loading) {
    return (
      <div className="page center">
        <p className="muted">Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div style={{ marginBottom: "24px" }}>
        <h1>Join an Ekub</h1>
        <p className="muted">Browse available rotating savings groups</p>
      </div>

      {ekubs.length === 0 ? (
        <GlassPanel>
          <p className="muted" style={{ textAlign: "center", padding: "40px" }}>
            No available Ekubs at the moment.{" "}
            <a href="/ekub/create" style={{ color: "var(--accent)" }}>
              Create one
            </a>{" "}
            to get started!
          </p>
        </GlassPanel>
      ) : (
        <div className="cards">
          {ekubs.map((ekub) => (
            <GlassPanel key={ekub._id} className="ekub-card">
              <div className="ekub-card-header">
                <h3>{ekub.name}</h3>
                <span className="badge">{ekub.frequency}</span>
              </div>

              <p className="muted">{ekub.description}</p>

              <div style={{ marginTop: "12px", marginBottom: "12px", fontSize: "14px" }}>
                <p style={{ margin: "4px 0", color: "var(--muted)" }}>
                  Contribution: <strong>{ekub.contributionAmount.toLocaleString()} ETB</strong>
                </p>
                <p style={{ margin: "4px 0", color: "var(--muted)" }}>
                  Members: <strong>{ekub.currentMembers}/{ekub.totalMembers}</strong>
                </p>
              </div>

              <div className="ekub-card-footer" style={{ display: "flex", gap: "8px" }}>
                <button
                  className="btn small ghost"
                  onClick={() => nav(`/ekub/${ekub._id}`)}
                >
                  View Details
                </button>
                {user && ekub.currentMembers < ekub.totalMembers && (
                  <button
                    className="btn small"
                    onClick={() => handleJoin(ekub._id)}
                    disabled={joining === ekub._id}
                  >
                    {joining === ekub._id ? "Joining..." : "Join"}
                  </button>
                )}
                {!user && (
                  <button className="btn small" onClick={() => nav("/login")}>
                    Login to Join
                  </button>
                )}
              </div>
            </GlassPanel>
          ))}
        </div>
      )}
    </div>
  );
}