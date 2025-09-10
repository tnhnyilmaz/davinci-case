import React from 'react'

type EditModalProps = {
    editedTitle: string;
    setEditedTitle: React.Dispatch<React.SetStateAction<string>>;
    editedBody: string;
    setEditedBody: React.Dispatch<React.SetStateAction<string>>;
    setEdit: React.Dispatch<React.SetStateAction<boolean>>;
    handleSaveEdit: () => void;
};

const EditModal = ({
    editedTitle,
    setEditedTitle,
    editedBody,
    setEditedBody,
    setEdit,
    handleSaveEdit,
}: EditModalProps) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-3/5 h-3/5 flex flex-col justify-between">
                <h2 className="text-lg font-bold mb-4">Edit Post</h2>
                <div className="flex flex-col flex-grow">
                    <label className="mb-2 font-semibold">Başlık:</label>
                    <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        className="border border-gray-300 rounded p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <label className="mb-2 font-semibold">İçerik:</label>
                    <textarea
                        value={editedBody}
                        onChange={(e) => setEditedBody(e.target.value)}
                        className="border border-gray-300 rounded p-2 h-full resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="flex justify-end gap-4 py-4">
                    <button
                        onClick={() => setEdit(false)}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSaveEdit}
                        className="px-4 py-2 text-white rounded hover:opacity-80 bg-blue-500 hover:bg-blue-600"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}

export default EditModal
