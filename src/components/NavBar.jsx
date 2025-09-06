import "./NavBar.css";
import logo from "./../assets/Logo-White.png";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  const [menu, setMenu] = useState(false);

  // animation variants for mobile nav items
  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* Desktop Nav */}
      <nav className="navbox">
        <img src={logo} alt="Ecell Logo" />
        <div className="links-list">
          <NavLink to="/"><li className="list-items">Home</li></NavLink>
          <NavLink to="/events"><li className="list-items">Events</li></NavLink>
          <NavLink to="/gallery"><li className="list-items">Gallery</li></NavLink>
          <NavLink to="/team"><li className="list-items">Our Team</li></NavLink>
          <NavLink to="/testimonials"><li className="list-items">Testimonials</li></NavLink>
          <NavLink to="/contact-us"><li className="list-items">Contact Us</li></NavLink>
        </div>
      </nav>

      {/* Mobile Nav Header */}
      <nav className="mobile-nav">
        <img src={logo} alt="Logo of Ecell" />
        <i
          onClick={() => setMenu(!menu)}
          className={!menu ? "fas fa-bars" : "far fa-times-circle text-3xl"}
        />
      </nav>

      {/* Mobile Menu with animation */}
      <AnimatePresence>
        {menu && (
          <motion.div
            className="mobile-list is-active"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
          >
            {[
              { to: "/", label: "Home" },
              { to: "/events", label: "Events" },
              { to: "/gallery", label: "Gallery" },
              { to: "/team", label: "Our Team" },
              { to: "/testimonials", label: "Testimonials" },
              { to: "/contact-us", label: "Contact Us" },
            ].map((link, index) => (
              <NavLink key={link.to} to={link.to}>
                <motion.li
                  className="list-items"
                  onClick={() => setMenu(false)}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                >
                  {link.label}
                </motion.li>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
