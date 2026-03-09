import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProtectedRoute from "./compoents/ProtectedRoute";
import {Toaster} from "react-hot-toast"

function App() {
  return (
       <>
       <Toaster/>
       <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home/>
            </ProtectedRoute>
          }
        />

      </Routes>
       </>
    );
}

export default App;