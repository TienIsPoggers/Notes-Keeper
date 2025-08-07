
import { Routes,Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import Navbar from "./layout/Navbar"
import NotePreview from './component/NotePreview.jsx';
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />}>
          <Route path="notes/:id" element={<NotePreview />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
