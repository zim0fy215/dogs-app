import { Routes, Route, NavLink } from "react-router";
import HomePage from "./pages/HomePage";
import DogsLayout from "./pages/DogsLayout";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end>
          Strona główna
        </NavLink>
        <NavLink to="/dogs">Rasy psow</NavLink>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dogs/*" element={<DogsLayout />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
