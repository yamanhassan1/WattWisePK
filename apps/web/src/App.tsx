import { BrowserRouter, Route, Routes } from "react-router-dom";
import { NotFound } from "./routes/NotFound";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
