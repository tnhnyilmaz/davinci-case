import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import BackgroundShape from "../components/background/BackgroundShape";
import { fetchPosts } from "../redux/postsSlice";
import type { AppDispatch, RootState } from "../redux/store";

const HomePage = () => {
    const dispatch = useDispatch<AppDispatch>();

    const { posts, loading, error } = useSelector(
        (state: RootState) => state.posts
    );

    useEffect(() => {
        dispatch(fetchPosts());
    }, [dispatch]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="relative w-full min-h-screen bg-bgLight overflow-hidden">
            {/* Navbar en üste sabit */}
            


            {/* BackgroundShape arka plana absolute yerleştirilir */}
            <div className="absolute inset-0 z-0">
                <BackgroundShape />
            </div>

            {/* İçerik navbar’ın altında başlıyor */}
            <div className="relative z-10 container mx-auto pt-20">

            </div>

        </div>
    );
};

export default HomePage;