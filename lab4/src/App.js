import React from "react";
import { render } from "react-dom";
import SearchParams from "./SearchParams";
import WrappedDetails from "./Details";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/:category/details/:id" element={<WrappedDetails />} />
          <Route path="/" element={<SearchParams />} />
        </Routes>
      </Router>
    </div>
  );
};

render(<App />, document.getElementById("root"));
