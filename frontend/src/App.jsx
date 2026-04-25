import Dashboard from "./components/Dashboard";
import InteractionForm from "./components/InteractionForm";
import InteractionList from "./components/InteractionList";
import AIAssistant from "./components/AIAssistant";
import LogoutButton from "./components/LogoutButton";
import "./index.css";

function App() {
  return (
    <div className="app-page">
      <header className="top-header">
        <div className="header-actions">
          <LogoutButton />
        </div>

        <h1>HCP Interaction Logger</h1>
        <p>AI-powered healthcare interaction tracking</p>
      </header>

      <Dashboard />

      <div className="main-layout">
        <div className="left-section">
          <InteractionForm />
          <InteractionList />
        </div>

        <div className="right-section">
          <AIAssistant />
        </div>
      </div>
    </div>
  );
}

export default App;