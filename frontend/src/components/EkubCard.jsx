import { Link } from "react-router-dom";
import GlassPanel from "./GlassPanel.jsx";

export default function EkubCard({ ekub }) {
  return (
    <GlassPanel className="ekub-card">
      <div className="ekub-card-header">
        <h3>{ekub.name}</h3>
        <span className="badge">{ekub.frequency || "monthly"}</span>
      </div>

      <p className="muted">{ekub.description}</p>

      <div className="ekub-card-footer">
        <Link to={`/ekub/${ekub._id}`} className="btn small ghost">
          View
        </Link>
      </div>
    </GlassPanel>
  );
}
