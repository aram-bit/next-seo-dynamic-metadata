import React from "react";

function NestedLayout({ children }) {
  return (
    <div>
      <header className="bg-blue-400">nested header</header>
      NestedLayout{children}
      <footer className="bg-green-400">nested footer</footer>
    </div>
  );
}

export default NestedLayout;
