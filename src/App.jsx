import React, { useState } from "react";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Page4 from "./Page4";

function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    <Page1 />,
    <Page2 />,
    <Page3 />,
    <Page4 />
  ];

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">
      
      {/* Show Current Page */}
      <div className="w-full">
        {pages[currentPage]}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className="px-5 py-2 bg-red-500 text-white rounded"
        >
          Previous
        </button>

        <button
          onClick={nextPage}
          disabled={currentPage === pages.length - 1}
          className="px-5 py-2 bg-blue-500 text-white rounded"
        >
          Next
        </button>

      </div>
    </div>
  );
}

export default App;