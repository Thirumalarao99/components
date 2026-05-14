import React, { useState } from "react";

function App() {
  const [show, setShow] = useState(false);

  const toggleText = () => {
    setShow(!show);
  };

  return (
    <div className="p-1">

      <button
        onClick={toggleText}
        className="px-4 py-2 bg-cyan-700 text-white rounded"
      >
        {show ? "Hide" : "Show"}
      </button>

      {show && (
        <p className="mt-5 text-lg">
          This paragraph can be shown and hidden.
        </p>
      )}

    </div>
  );
}

export default App;