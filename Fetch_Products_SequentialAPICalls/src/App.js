import Store from "./components/Store";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h2>Products List Fetching using sequential fetch requests</h2>
      <Store />
    </div>
  );
}
