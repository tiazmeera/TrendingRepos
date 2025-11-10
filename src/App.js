import React from "react";
import RepoList from "./pages/RepoList";
import BottomNav from "./components/BottomNav";
import "./styles.css";

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h2>Trending Repos</h2>
      </header>
      <main className="content">
        <RepoList />
      </main>
      <BottomNav />
    </div>
  );
}

export default App;
