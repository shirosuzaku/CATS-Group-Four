import { useState, useEffect } from "react";
import EkubCard from "@/components/EkubCard.jsx";
import { mockApi } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function Home() {
  const [ekubs, setEkubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEkubs();
  }, []);

  const loadEkubs = async () => {
    setLoading(true);
    try {
      const allEkubs = await mockApi.getEkubs();
      setEkubs(allEkubs.slice(0, 6)); // Show first 6 ekubs
    } catch (error) {
      console.error("Error loading ekubs:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page grid">
      <section>
        <h1>Discover Ekubs</h1>
        <p className="muted">Join a group or create your own.</p>

        {loading ? (
          <p className="muted">Loading...</p>
        ) : ekubs.length === 0 ? (
          <GlassPanel>
            <p className="muted" style={{ textAlign: "center", padding: "40px" }}>
              No Ekubs available at the moment.
            </p>
          </GlassPanel>
        ) : (
          <div className="cards">
            {ekubs.map((e) => (
              <EkubCard key={e._id} ekub={e} />
            ))}
          </div>
        )}
      </section>

      <aside>
        <GlassPanel className="sidebar">
          <h3>How it works</h3>
          <ol style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
            <li>Create or join a group</li>
            <li>Contribute weekly/monthly</li>
            <li>Receive payout when it's your turn</li>
          </ol>
        </GlassPanel>
      </aside>
    </div>
  );
}
