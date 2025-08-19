import React from "react";
import "./App.css";
import Header from "./components/Header";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <div className="App relative min-h-screen bg-background">
        {/* Header handles all navigation and page display */}
        <Header />
      </div>
    </AuthProvider>
  );
}

export default App;
