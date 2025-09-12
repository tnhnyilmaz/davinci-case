import React, { useState } from "react";
// Post oluştuturken açılan modal
type CreatePostModalProps = {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    onSave: (title: string, body: string) => void;
};
const CreateModal = ({ open, setOpen, onSave }: CreatePostModalProps) => {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-96 flex flex-col gap-4">
                {/* Modal Başlık, Inputlar ve Butonlar */}
                <h2 className="text-xl font-bold">Create Post</h2>
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-2 rounded"
                />
                <textarea
                    placeholder="Body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="border p-2 rounded"
                />
                <div className="flex justify-end gap-2">
                    <button onClick={() => setOpen(false)} className="bg-gray-400 p-2 rounded">Cancel</button>
                    <button
                        onClick={() => {
                            onSave(title, body);
                            setTitle("");
                            setBody("");
                            setOpen(false);
                        }}
                        className="bg-orange p-2 rounded text-white"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};
export default CreateModal;