import { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import CustomNavbar from "./components/navbar/customNavbar";
import PostsPage from './pages/PostsPage';
import UserPostPage from "./pages/UserPostPage";
import UsersPage from "./pages/UsersPage";

function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Posts");
  return (
    <>
      <Router>
        <CustomNavbar open={open} setOpen={setOpen} active={active} setActive={setActive} />
        <Routes>
          <Route path="/" element={<PostsPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/user/:id/posts" element={<UserPostPage />} />

        </Routes>
      </Router>
    </>
  );
}

export default App;