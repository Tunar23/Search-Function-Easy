import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FavoritesPage from "./components/FavoriteProducts";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favorites" element={<FavoritesPage />} />
    </Routes>
  );
}

export default App;
