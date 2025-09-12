import React from "react";
    
type User = {
    id: number;
    name: string;
    username: string;
};

type Post = {
    id: number;
    title: string;
    userId: number;
    body: string;
};

type PostCardProps = {
    post: Post;
    user?: User;
    onDeleteClick: () => void;
    onEditClick: () => void;
};

const PostCard = ({ post, user, onDeleteClick, onEditClick }: PostCardProps) => {
    return (
        <div className="relative flex justify-center mt-10 group">
            <div className="w-full h-56 bg-blackCard rounded-2xl p-5 flex flex-col justify-between shadow-lg relative overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                { /* Post Body */}
                <p
                    className={`text-left text-white mt-5 mx-auto justify-center ${post.body.length > 200 ? "text-sm" : "text-base"
                        }`}
                >
                    {post.body}
                </p>
                { /* User Info & Edit/Delete Buttons */}
                <div className="flex gap-2 justify-between mt-2 items-center">
                    <div className="flex items-center gap-1">
                        <div className="w-10 h-10 rounded-full bg-white overflow-hidden">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/6858/6858485.png"
                                alt="User Avatar"
                                className="w-full h-full rounded-full"
                            />
                        </div>
                        <div className="text-white text-sm">
                            <p className="font-semibold text-xs">{user?.name ?? "Yükleniyor..."}</p>
                            <p className="font-extralight text-xs">@{user?.username ?? "..."}</p>
                        </div>
                    </div>
                    { /*/ Edit & Delete Buttons */}
                    <div className="flex gap-2">
                        <button
                            onClick={onDeleteClick}
                            className="p-2 w-8 h-8 justify-center bg-red-500 font-semibold rounded-lg flex items-center gap-3 text-white transform transition-transform duration-300 hover:scale-110 hover:bg-opacity-80"
                        >
                            {/* trash icon */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.942a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.14-2.04-2.25m.165 2.25l-.165-2.25C13.22 4.41 12.08 3.5 10.94 3.5m-3.9 0c-1.13 0-2.04.91-2.04 2.04v.916m7.5 0v.916"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={onEditClick}
                            className="p-2 w-8 h-8 justify-center bg-blue-500 font-semibold rounded-lg flex items-center gap-3 text-white transform transition-transform duration-300 hover:scale-110 hover:bg-opacity-80"
                        >
                            {/* edit icon */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {/** BAşlık kısmı */}
            <div
                className={`absolute top-0 justify-center left-1/2 text-center border-zinc-800 items-center border-2 font-semibold -translate-x-1/2 -translate-y-1/2 w-3/4 h-16 bg-white rounded-2xl p-5 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-200 ${post.title.length > 30 ? "text-sm" : "text-base"
                    }`}
            >
                {post.title}
            </div>
        </div>
    );
};

// Custom comparator ile sadece değişen post/user render olur
export default React.memo(PostCard, (prev, next) => {
    return (
        prev.post.id === next.post.id &&
        prev.post.title === next.post.title &&
        prev.post.body === next.post.body &&
        prev.user?.id === next.user?.id &&
        prev.user?.name === next.user?.name &&
        prev.user?.username === next.user?.username
    );
});
