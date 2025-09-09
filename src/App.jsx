import Background from "./components/Background/Background";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage/HomePage";
import DishesPage from "./components/DishesPage/DishesPage";
import RecipePage from "./components/RecipePage/RecipePage";
import Header from "./components/Header/Header";
import { SearchProvider } from "./contexts/SearchContext";

function App() {
  return (
    <>
      <SearchProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dishes" element={<DishesPage />} />
            <Route path="/recipe/:id" element={<RecipePage />} />
          </Routes>
        </Router>
      </SearchProvider>
    </>
  );
}

export default App;
