import { NavLink, useNavigate } from "react-router";

import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { token, currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header id="navbar">
      <NavLink id="brand" to="/">
        Mise
      </NavLink>
      <nav aria-label="Main">
        <NavLink to="/" end>
          Browse
        </NavLink>
        {token ? (
          <>
            <NavLink to="/recipes/new">New recipe</NavLink>
            <NavLink to="/my-recipes">My recipes</NavLink>
            {currentUser && <span>Hi, {currentUser.username}</span>}
            <button onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}