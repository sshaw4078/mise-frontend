import { Outlet } from "react-router";

import Navbar from "./Navbar";

/** The frame around every page: a skip link for keyboard users, the navbar, then the page itself. */
export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex="-1">
        <Outlet />
      </main>
    </>
  );
}