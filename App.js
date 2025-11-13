import React from "react";
// import RuleForm from "./components/RuleForm";
import AlertConfiguration from './components/AlertConfiguration';
import "./App.css";
import Navbar from "./components/Navbar"
// import "./rule.css";
// import AlertList from "./pages/alertlist"
export default function App() {
  return (
    <div>
      
      <div className="app-container">
        <div className="title-space">
        <h1 class="title-card" >Rule Editor</h1>
        <p class="title-des">Rule Builder & Alert Management</p>
        </div>
        <Navbar/>
        {/* <RuleForm /> */}
        {/* <AlertList/> */}
        
      </div>
      <div className="app-container-alert"><AlertConfiguration /></div>
    </div>
  );
}
