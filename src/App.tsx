import { Routes, Route, NavLink } from "react-router";
import HomePage from "./pages/HomePage";
import DogsPage from "./pages/DogsPage";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end>
          Strona główna
        </NavLink>
        <NavLink to="/dogs">Rasy psow</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dogs" element={<DogsPage />} />
      </Routes>
    </>
  );
}

export default App;
