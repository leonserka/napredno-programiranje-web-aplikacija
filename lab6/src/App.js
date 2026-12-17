import React from "react";
import { render } from "react-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchParams from "./SearchParams";
import WrappedDetails from "./Details";

const App = () => {
  return (
    <Router>
      <main>
        <Routes>
          <Route path="/" element={<SearchParams />} />
          <Route path="/:category/details/:id" element={<WrappedDetails />} />
        </Routes>
      </main>
    </Router>
  );
};

render(<App />, document.getElementById("root"));
