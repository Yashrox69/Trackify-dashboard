import {
  FiSearch,
  FiBell,
  FiPlus,
} from "react-icons/fi";

function Topbar() {
  return (
    <header className="topbar">

      <div className="search-bar">
        <FiSearch />

        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="topbar-right">

        <button className="new-btn">
          <FiPlus />
          New
        </button>

        <button className="circle-btn">
          <FiBell />
        </button>

        <div className="profile-avatar"></div>

      </div>

    </header>
  );
}

export default Topbar;