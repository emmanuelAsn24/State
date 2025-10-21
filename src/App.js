// src/App.js

import "bootstrap/dist/css/bootstrap.min.css";
import PlayersList from "./PlayerList.js";
import './App.css';


function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "1.5rem 0", color: "#007bff" }}>
        FIFA Players Cards
      </h1>
      <PlayersList />
    </div>
  );
}

export default App;
