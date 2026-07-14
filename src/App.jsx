import { BrowserRouter, Routes, Route } from "react-router-dom";
import RecognitionPage from "./pages/RecognitionPage";
import GuidePage from "./pages/GuidePage";
import MapPage from "./pages/WasteMapPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RecognitionPage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;