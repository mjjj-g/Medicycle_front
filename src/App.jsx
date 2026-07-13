import { BrowserRouter, Routes, Route } from "react-router-dom";
import RecognitionPage from "./pages/RecognitionPage";
import GuidePage from "./pages/GuidePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecognitionPage />} />
        <Route path="/guide" element={<GuidePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;