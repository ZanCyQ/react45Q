import React, { useState, useEffect } from "react";
import Home from "./pages/Home";   
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const [showSite, setShowSite] = useState(false); // Site visible ya nahi
  const [welcomeStep, setWelcomeStep] = useState(0); // 0 = hide, 1-4 = messages

  useEffect(() => {
    const timers = [];

    // Step 1: 0-3 sec
    timers.push(setTimeout(() => setWelcomeStep(1), 0));
    // Step 2: 3-6 sec
    timers.push(setTimeout(() => setWelcomeStep(2), 3000));
    // Step 3: 6-9 sec
    timers.push(setTimeout(() => setWelcomeStep(3), 6000));
    // Step 4: 9-12 sec
    timers.push(setTimeout(() => setWelcomeStep(4), 9000));
    // After 12 sec, hide welcome and show site
    timers.push(setTimeout(() => {
      setWelcomeStep(0);
      setShowSite(true);
    }, 12000));

    return () => timers.forEach(timer => clearTimeout(timer));
  }, []);

  const messages = [
    "",
    "Welcome to our site! 🌟",
    "Explore our features 🔥",
    "Check out latest updates 🚀",
    "Get started now 🎉"
  ];

  if (!showSite) {
    // Sirf welcome messages dikhao
    return (
      <div 
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.8)",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          zIndex: 1000
        }}
      >
        {messages[welcomeStep]}
      </div>
    );
  }

  // 12 second ke baad normal site render
  return (
    <div>
      {/* Navigation */}
      <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <button onClick={() => setShowSite(true)}>Home</button>
        <button onClick={() => setShowSite(true)}>About</button>
        <button onClick={() => setShowSite(true)}>Contact</button>
      </nav>

      <hr />

      {/* Page Rendering */}
      <div style={{ padding: "20px" }}>
        <About /> {/* Default page */}
      </div>
    </div>
  );
}

export default App;
