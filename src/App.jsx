import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./ThemeContext";
import { Toaster } from "react-hot-toast";
import PurpleTech from "./PurpleTech";
import AdminDashboard from "./AdminDashboard";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: "'Poppins', sans-serif",
              fontSize: "14px",
              borderRadius: "10px",
              padding: "12px 18px",
            },
            success: {
              style: { background: "#f5f3ff", color: "#5b21b6", border: "1px solid #c4b5fd" },
              iconTheme: { primary: "#7c3aed", secondary: "#fff" },
            },
            error: {
              style: { background: "#fff1f2", color: "#be123c", border: "1px solid #fecdd3" },
              iconTheme: { primary: "#e11d48", secondary: "#fff" },
            },
          }}
        />
        <Routes>
          <Route path="/" element={<PurpleTech />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
