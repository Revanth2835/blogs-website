import "./App.css";
import Login from "./Pages/Login/Login";
import Registration from "./Pages/Registration/Registration";
import Home from "./Pages/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import CategoryBlogs from "./Pages/CategoryBlogs/CategoryBlogs";
import DedicatedBlog from "./Pages/DedicatedBlog/DedicatedBlog";
import { Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import MainLayout from "./Components/MainLayout/MainLayout";
function App() {
  // let path = window.location.pathname;
  // let locations = ['/Login', '/Registration']
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Blogs/:category" element={<CategoryBlogs />} />
          <Route path="/Blog/:id" element={<DedicatedBlog />} />
        </Route>
        <Route path="/Login" element={<Login />} />
        <Route path="/Registration" element={<Registration />} />
      </Routes>
    </>
  );
}

export default App;
