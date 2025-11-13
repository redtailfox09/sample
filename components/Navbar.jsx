import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import "./Navbar.css"
import RuleForm from "../pages/RuleForm";
import Alertpage from "../pages/alertactivelist"
import ViolationPage from '../pages/ViolationPage';
// Dummy Pages
const RuleConfig = () => <div id="page-content"><RuleForm/></div>;
const Activealerts = () => <div id="page-content"><Alertpage/></div>;
const Violation = () => <div id="page-content"><ViolationPage/>      </div>;

// Navbar Component
const Navbar = ({ links }) => {
  return (
    <nav id="navbar">
      <div id="navbar-links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            id="navbar-link"
            to={link.path}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

const App = () => {
  const [navLinks] = useState([
    { name: 'RuleConfig', path: '/ruleconfig' },
    { name: 'Active Alerts', path: '/Activealerts' },
    { name: 'Violation', path: '/violation' },
  ]);

  return (
    <Router>
      <Navbar links={navLinks} />
      <Routes>
        <Route path="/ruleconfig" element={<RuleConfig />} />
        <Route path="/Activealerts" element={<Activealerts />} />
        <Route path="/violation" element={<Violation />} />
        <Route path="*" element={<div id="page-content">Select a page from Navbar</div>} />
      </Routes>
    </Router>
  );
};

export default App;
