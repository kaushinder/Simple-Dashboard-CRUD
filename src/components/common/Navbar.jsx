import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/products">⚡ DevBoard</Link>
      </div>

      <div className="navbar-links">
        <Link
          to="/products"
          className={`nav-link ${isActive("/products") ? "active" : ""}`}
        >
          Products
        </Link>
        <Link
          to="/todos"
          className={`nav-link ${isActive("/todos") ? "active" : ""}`}
        >
          Todos
        </Link>
      </div>

      <div className="navbar-user">
        {user && (
          <span className="user-info">
            <img
              src={
                user.image ||
                `https://ui-avatars.com/api/?name=${user.firstName}&background=6366f1&color=fff`
              }
              alt="avatar"
              className="user-avatar"
            />
            <span>
              {user.firstName} {user.lastName}
            </span>
          </span>
        )}
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
