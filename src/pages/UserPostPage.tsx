import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import BackgroundShape from "../components/background/BackgroundShape";
import PostCard from "../components/background/post/PostCard";
import DelEditModal from "../components/modal/delEditModal";
import EditModal from "../components/modal/editModal";
import UserInfo from "../components/UserPost/UserInfo";
import { deletePost, editPost, fetchPostsByUserId } from "../redux/postsSlice";
import type { AppDispatch, RootState } from "../redux/store";
import { fetchUserById } from "../redux/usersSlice";

const UserPostPage = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useDispatch<AppDispatch>();
    const { users, loading, error } = useSelector((state: RootState) => state.users);
    const { userPosts } = useSelector((state: RootState) => state.posts);
    const [selectedPostId, setSelectedPostId] = React.useState<number | null>(null);

    const [deleteModal, setDeleteModal] = React.useState(false);
    const [edit, setEdit] = React.useState(false);
    const [editedTitle, setEditedTitle] = useState("");
    const [editedBody, setEditedBody] = useState("");


    const handleEditClick = (post: { id: number; title: string; body: string }) => {
        setSelectedPostId(post.id);
        setEditedTitle(post.title);
        setEditedBody(post.body);
        setEdit(true);
    };
    const handleSaveEdit = () => {
        if (selectedPostId !== null) {
            dispatch(editPost({ id: selectedPostId, title: editedTitle, body: editedBody }));
            setEdit(false);
            setSelectedPostId(null);
        }
    };

    useEffect(() => {
        if (id) {
            dispatch(fetchUserById(Number(id)));
            dispatch(fetchPostsByUserId(Number(id)));
        }
    }, [id, dispatch]);
    const handleConfirmDelete = () => {
        if (selectedPostId !== null) {
            dispatch(deletePost(selectedPostId));
            setDeleteModal(false);
            setSelectedPostId(null);
        }
    };
    const handleDeleteClick = (postId: number) => {
        setSelectedPostId(postId);
        setDeleteModal(true);
    }
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    if (users.length === 0) return <p>No user found</p>;

    const user = users[0];

    return (
        <div className="relative w-full min-h-screen bg-bgLight overflow-hidden">
            {/* Background */}
            <div className="fixed inset-0 z-0">
                <BackgroundShape />
            </div>

            {/* İçerik */}
            <div className="relative z-10 container mx-auto pt-20 ">
                <UserInfo
                    user={user}
                />


            </div>
            <div className="relative z-10 container mx-auto pt-10 pb-20">
                <h2 className="text-2xl font-bold text-center mb-6">All Posts By {user.name}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {userPosts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={{ id: post.id, title: post.title, text: post.body }}
                            setDeleteModal={setDeleteModal}
                            edit={edit}
                            setEdit={setEdit}
                            deleteModal={deleteModal}
                            onDeleteClick={() => handleDeleteClick(post.id)}
                            onEditClick={() => handleEditClick(post)}
                        />
                    ))}
                </div>
            </div>
            {deleteModal && <DelEditModal onConfirm={handleConfirmDelete} delEdit={{ type: "delete", title: "Confirm Deletion", text: "Are you sure you want to delete this post?" }} setDeleteModal={setDeleteModal} />}
            {edit && (
                <EditModal
                    editedTitle={editedTitle}
                    setEditedTitle={setEditedTitle}
                    editedBody={editedBody}
                    setEditedBody={setEditedBody}
                    setEdit={setEdit}
                    handleSaveEdit={handleSaveEdit}
                />
            )}

        </div>
    )
}

export default UserPostPage;
