// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   useEffect(() => {
//      const userEmail = localStorage.getItem("userEmail");
//     setIsAuthenticated(!!userEmail);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("userEmail");
//     setIsAuthenticated(false);
//     window.location.reload();
//   };

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   return (
//     <div className="nav">
//       <div className="nav1">
//         <div className="logo">
//           <img src="/logo.png" alt="Logo" />
//           <Link to="/" style={{ textDecoration: "none" }}>
//             <h1>EventHorizon</h1>
//           </Link>
//         </div>
//       </div>
//       <div className="hamburger" onClick={toggleMenu}>
//         &#9776;
//       </div>
//       <div className={`nav2 ${isMenuOpen ? "open" : ""}`}>
//         <Link to="/events">Events</Link>
//         <Link to="/blog">Blog</Link>
//         <Link to="/gallery">Gallery</Link>
//         {isAuthenticated && <Link to="/host-event">Host an Event</Link>}
//         <div id="auth-buttons">
//           {!isAuthenticated ? (
//             <>
//               <Link to="/login">Login/</Link>
//               <Link to="/register">Register</Link>
//             </>
//           ) : (
//             <button onClick={handleLogout}>Logout</button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import LoadingScreen from "./LoadingScreen";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated, logout } = useContext(AuthContext);

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      logout();
      setLoading(false);
    }, 600);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {loading && <LoadingScreen />}
      <div className="nav">
        <div className="nav1">
          <div className="logo">
            <img src="/logo.png" alt="Logo" />
            <Link to="/" style={{ textDecoration: "none" }}>
              <h1>EventHorizon</h1>
            </Link>
          </div>
        </div>
        <div className="hamburger" onClick={toggleMenu}>
          &#9776;
        </div>
        <div className={`nav2 ${isMenuOpen ? "open" : ""}`}>
          <Link to="/events">Events</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/gallery">Gallery</Link>
          {isAuthenticated && <Link to="/host-event">Host an Event</Link>}
          <div id="auth-buttons">
            {!isAuthenticated ? (
              <>
                <Link to="/login">Login/</Link>
                <Link to="/register">Register</Link>
              </>
            ) : (
              <button onClick={handleLogout}>Logout</button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;