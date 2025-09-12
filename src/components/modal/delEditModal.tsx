import React from 'react';

type delEditModalProps = {
    delEdit: {
        type: 'delete' | 'edit',
        title: string,
        text: string,

    };
    setDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
    onConfirm?: () => void;

}

{ /** Delete işlemi yaparken açılacak olan modal */}
const DelEditModal = ({ delEdit, setDeleteModal ,onConfirm}: delEditModalProps) => {

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-lg font-bold mb-4">{delEdit.title}</h2>
                <p className="mb-4">{delEdit.text}</p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={() => setDeleteModal(false)}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            if (onConfirm) onConfirm();
                            setDeleteModal(false); 
                        }}
                        className={`px-4 py-2 text-white rounded hover:opacity-80 ${delEdit.type === 'delete' ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
                            }`}
                    >
                        {delEdit.type === 'delete' ? 'Delete' : 'Edit'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DelEditModal