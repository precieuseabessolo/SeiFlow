import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Expenses from "./pages/Expenses";
import Notes from "./pages/Notes";
import Reminders from "./pages/Reminders";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-100">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="p-6 flex-1">
            <Routes>
              <Route path="/"          element={<Dashboard />} />
              <Route path="/tasks"     element={<Tasks />} />
              <Route path="/expenses"  element={<Expenses />} />
              <Route path="/notes"     element={<Notes />} />
              <Route path="/reminders" element={<Reminders />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;