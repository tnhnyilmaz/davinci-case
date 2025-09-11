import { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import CustomNavbar from "./components/navbar/customNavbar";
import PostsPage from './pages/PostsPage';
import UserPostPage from "./pages/UserPostPage";
import UsersPage from "./pages/UsersPage";
import React from "react";
import CreateModal from "./components/modal/CreateModal";
import { useDispatch } from "react-redux";
import { createPost } from "./redux/postsSlice";
import type { AppDispatch } from "./redux/store";

function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Posts");
  const [createModalOpen, setCreateModalOpen] = React.useState(false);
const dispatch = useDispatch<AppDispatch>();
  return (
    <>
      <Router>
        <CustomNavbar
          open={open}
          setOpen={setOpen}
          active={active}
          setActive={setActive}
          onCreateClick={() => setCreateModalOpen(true)} // burası modal açacak
        />
        <Routes>
          <Route path="/" element={<PostsPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/user/:id/posts" element={<UserPostPage />} />

        </Routes>
        <CreateModal
          open={createModalOpen}
          setOpen={setCreateModalOpen}
          onSave={(title, body) => {
            dispatch(createPost({ title, body, userId: 1 }));
            console.log({ title, body });
          }} />
      </Router>
    </>
  );
}

export default App;