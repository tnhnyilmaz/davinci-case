import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BackgroundShape from "../components/background/BackgroundShape";
import PostCard from "../components/background/post/PostCard";
import { deletePost, editPost, fetchPosts } from "../redux/postsSlice";
import type { AppDispatch, RootState } from "../redux/store";
import { fetchUserById } from "../redux/usersSlice";

const DelEditModal = React.lazy(() => import("../components/modal/delEditModal"));
const EditModal = React.lazy(() => import("../components/modal/editModal"));

type User = { id: number; name: string; username: string; };

const PostsPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    const posts = useSelector((state: RootState) => state.posts.posts);
    const postsLoading = useSelector((state: RootState) => state.posts.loading);
    const postsError = useSelector((state: RootState) => state.posts.error);

    const users = useSelector((state: RootState) => state.users.users);
    const usersLoading = useSelector((state: RootState) => state.users.loading);
    const usersError = useSelector((state: RootState) => state.users.error);

    const [deleteModal, setDeleteModal] = useState(false);
    const [edit, setEdit] = useState(false);
    const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
    const [editedTitle, setEditedTitle] = useState("");
    const [editedBody, setEditedBody] = useState("");
    const [selectedPostForEdit, setSelectedPostForEdit] = useState<number | null>(null);

    useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

    useEffect(() => {
        // posts yüklendikten sonra, eğer users dizisi boşsa, postların userId'lerine göre kullanıcıları çek
        if (posts.length > 0) {
            const userIdsInPosts = [...new Set(posts.map((p) => p.userId))];
            const fetchedUserIds = users.map((u) => u.id);
            userIdsInPosts.forEach((id) => {
                if (!fetchedUserIds.includes(id)) dispatch(fetchUserById(id));
            });
        }
    }, [posts, users, dispatch]);
 
    // users dizisini id'ye göre map'e çeviriyoruz
    const usersById = useMemo(() => {
        const map = new Map<number, User>();
        users.forEach((u) => map.set(u.id, u));
        return map;
    }, [users]);


    // usecallback ile sarmalanmış fonksiyonlar
    // böylece props olarak geçerken referans değişimi olmaz
    // ve PostCard componenti gereksiz yere re-render olmaz
    // çünkü PostCard React.memo ile sarmalanmış durumda
    const handleEditClick = useCallback((post: { id: number; title: string; body: string }) => {
        setSelectedPostForEdit(post.id);
        setEditedTitle(post.title);
        setEditedBody(post.body);
        setEdit(true);
    }, []);

    //
    const handleSaveEdit = useCallback(() => {
        // selectedPostForEdit null değilse düzenlemeyi dispatch et
        if (selectedPostForEdit !== null) {
            dispatch(editPost({ id: selectedPostForEdit, title: editedTitle, body: editedBody }));
            setEdit(false);
            setSelectedPostForEdit(null);
        }
    }, [dispatch, selectedPostForEdit, editedTitle, editedBody]);

    const handleDeleteClick = useCallback((postId: number) => {
        // selectedPostId'yi ayarla ve modalı aç
        setSelectedPostId(postId);
        setDeleteModal(true);
    }, []);

    const handleConfirmDelete = useCallback(() => {
        if (selectedPostId !== null) {
            dispatch(deletePost(selectedPostId));
            setDeleteModal(false);
            setSelectedPostId(null);
        }
    }, [dispatch, selectedPostId]);

    // stabilize callback wrapper
    const getDeleteHandler = useCallback((id: number) => () => handleDeleteClick(id), [handleDeleteClick]);
    const getEditHandler = useCallback(
        (post: { id: number; title: string; body: string }) => () => handleEditClick(post),
        [handleEditClick]
    );

    if (postsLoading || (posts.length > 0 && users.length === 0 && usersLoading)) return <div>Loading...</div>;
    if (postsError) return <div>Error fetching posts: {postsError}</div>;
    if (usersError) return <div>Error fetching users: {usersError}</div>;

    return (
        <div className="relative w-full min-h-screen bg-bgLight overflow-hidden">
            <div className="fixed inset-0 z-0"><BackgroundShape /></div>

            <div className="relative z-10 container mx-auto pt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {posts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            user={usersById.get(post.userId)}
                            onDeleteClick={getDeleteHandler(post.id)}
                            onEditClick={getEditHandler(post)}
                        />
                    ))}
                </div>
            </div>

            <Suspense fallback={null}>
                {deleteModal && (
                    <DelEditModal
                        onConfirm={handleConfirmDelete}
                        delEdit={{ type: "delete", title: "Confirm Deletion", text: "Are you sure?" }}
                        setDeleteModal={setDeleteModal}
                    />
                )}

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
            </Suspense>
        </div>
    );
};

export default React.memo(PostsPage);
