import { Link } from "react-router-dom";
import "../../SideBar.css";

function SideBar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Dashboard</h3>
      </div>
      <ul className="sidebar-menu">
        <li>
          <Link to="/dashboard">Overview</Link>
        </li>
        <li>
          <Link to="/products">Products</Link>
        </li>
        <li>
          <Link to="/users">Users</Link>
        </li>
      </ul>
    </aside>
  );
}

export default SideBar;