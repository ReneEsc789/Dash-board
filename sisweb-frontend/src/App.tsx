import type { FC } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const App: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export default App;


