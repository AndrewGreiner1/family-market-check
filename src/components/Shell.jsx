import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Shell() {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <ScrollToTop />
      <main id="content" className="page">
        <Outlet />
        <div className="end-space" aria-hidden="true" />
      </main>
      <nav className="tabbar" aria-label="Primary">
        <div className="tabbar-inner">
          <NavLink to="/learn">Learn</NavLink>
          <NavLink to="/briefings">Briefings</NavLink>
        </div>
      </nav>
    </>
  );
}
