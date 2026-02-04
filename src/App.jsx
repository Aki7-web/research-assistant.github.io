import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import UserGuide from "./pages/UserGuide";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Notes from "./pages/Notes";
import UploadPaper from "./pages/UploadPaper";
import Discussion from "./pages/Discussion";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/guide" element={<UserGuide />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/upload" element={<UploadPaper />} />
        <Route path="/discussion" element={<Discussion />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}
