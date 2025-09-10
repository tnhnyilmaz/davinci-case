import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BackgroundShape from '../components/background/BackgroundShape';
import PostCard from '../components/background/post/PostCard';
import DelEditModal from '../components/modal/delEditModal';
import EditModal from '../components/modal/editModal';
import { deletePost, editPost, fetchPosts } from '../redux/postsSlice';
import type { AppDispatch, RootState } from '../redux/store';

const PostsPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { posts, loading, error } = useSelector(
        (state: RootState) => state.posts
    );
    const [deleteModal, setDeleteModal] = React.useState(false);
    const [edit, setEdit] = React.useState(false);
    const [selectedPostId, setSelectedPostId] = React.useState<number | null>(null);
    const [editedTitle, setEditedTitle] = React.useState("");
    const [editedBody, setEditedBody] = React.useState("");
    const [selectedPostForEdit, setSelectedPostForEdit] = React.useState<number | null>(null);


    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    const handleEditClick = (post: { id: number; title: string; body: string }) => {
        setSelectedPostForEdit(post.id);
        setEditedTitle(post.title);
        setEditedBody(post.body);
        setEdit(true);
    };

    const handleSaveEdit = () => {
        if (selectedPostForEdit !== null) {
            dispatch(
                editPost({
                    id: selectedPostForEdit,
                    title: editedTitle,
                    body: editedBody,
                })
            );
            setEdit(false);
            setSelectedPostForEdit(null);
        }
    };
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
    return (
        <div className="relative w-full min-h-screen bg-bgLight overflow-hidden">
            {/* BackgroundShape arka plana absolute yerleştirilir */}
            <div className="fixed inset-0 z-0">
                <BackgroundShape />
            </div>

            {/* İçerik navbar’ın ve arkaplanın üstünde */}
            <div className="relative z-10 container mx-auto pt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {posts.map((post) => (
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

    );
};

export default PostsPage;
