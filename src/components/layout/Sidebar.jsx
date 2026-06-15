import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiUserPlus,
  FiBriefcase,
  FiBarChart2,
  FiCheckSquare,
  FiCalendar,
  FiFileText,
} from "react-icons/fi";

function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo */}

      <div className="sidebar-logo">
        <div className="logo-symbol">TF</div>
        <div className="logo-text">TRACKIFY</div>
      </div>

      {/* Navigation */}

      <nav className="sidebar-nav">
        <NavLink to="/" className="nav-item">
          <FiHome />
          <span>Overview</span>
        </NavLink>

        <NavLink to="/customers" className="nav-item">
          <FiUsers />
          <span>Customers</span>
        </NavLink>

        <NavLink to="/leads" className="nav-item">
          <FiUserPlus />
          <span>Leads</span>
        </NavLink>

        <NavLink to="/deals" className="nav-item">
          <FiBriefcase />
          <span>Deals</span>
        </NavLink>

        <NavLink to="/insights" className="nav-item">
          <FiBarChart2 />
          <span>AI Insights</span>
        </NavLink>

        <NavLink to="/tasks" className="nav-item">
          <FiCheckSquare />
          <span>Tasks</span>
        </NavLink>

        <NavLink to="/calendar" className="nav-item">
          <FiCalendar />
          <span>Calendar</span>
        </NavLink>

        <NavLink to="/reports" className="nav-item">
          <FiFileText />
          <span>Reports</span>
        </NavLink>
      </nav>

      {/* Bottom */}

      <div className="sidebar-bottom">
        <div className="upgrade-card">
          <h4>Upgrade to Pro</h4>

          <p>
            Unlock advanced analytics,
            automation and AI insights.
          </p>
        </div>

        <div className="user-card">
          <div className="user-avatar"></div>

          <div>
            <div className="user-name">Yash Shah</div>
            <div className="user-role">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;