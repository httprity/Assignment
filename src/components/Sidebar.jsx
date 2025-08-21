// src/components/Sidebar.jsx
import React from "react";
import myPic from "../assets/mypic.jpg";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar(props) {
  const location = useLocation();
  const currentPath = location.pathname;

  // decide sidebar class
  let sidebarClass = "sidebar";
  if (props.isOpen) {
    sidebarClass = sidebarClass + " open";
  } else {
    sidebarClass = sidebarClass + " closed";
  }

  return (
    <aside className={sidebarClass}>
      <div className="sidebar__top">
        {/* toggle button */}
        <button className="toggle" onClick={props.onToggle}>
          {props.isOpen ? "«" : "»"}
        </button>

        {/* show profile section only if sidebar is open */}
        {props.isOpen ? (
          <div className="profile-mini">
            <img src={myPic} alt="avatar" className="avatar" />
            <div>
              <div className="name">Samprity Haque</div>
              <div className="email">httprity@gmail.com</div>
            </div>
          </div>
        ) : (
          <div></div>
        )}
      </div>

      {/* navigation links */}
      <nav className="nav">
        {/* profile link */}
        {currentPath === "/profile" ? (
          <Link to="/profile" className="nav__link active">
            <span>👤</span>
            {props.isOpen ? <span>Profile</span> : null}
          </Link>
        ) : (
          <Link to="/profile" className="nav__link">
            <span>👤</span>
            {props.isOpen ? <span>Profile</span> : null}
          </Link>
        )}

        {/* articles link */}
        {currentPath === "/articles" ? (
          <Link to="/articles" className="nav__link active">
            <span>📄</span>
            {props.isOpen ? <span>My Articles</span> : null}
          </Link>
        ) : (
          <Link to="/articles" className="nav__link">
            <span>📄</span>
            {props.isOpen ? <span>My Articles</span> : null}
          </Link>
        )}
      </nav>
    </aside>
  );
}
