function FeedbackList({ feedbacks, onEdit, onDelete }) {

    if (feedbacks.length === 0) {
        return <p className="text-center text-gray-500">No Feedback Submitted Yet!</p>
    }

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold text-green-700">Feedback List</h2>

            {feedbacks.map((fb, index) => (
            <div key={index} className="bg-green-50 p-4 rounded-xl shadow">
                <p><strong>Name:</strong> {fb.name}</p>
                <p><strong>Email:</strong> {fb.email}</p>
                <p><strong>Course:</strong> {fb.course}</p>
                <p><strong>Semester:</strong> {fb.semester}</p>
                <p><strong>Department:</strong> {fb.department}</p>
                <p><strong>Insturctor:</strong> {fb.instructor}</p>
                <p><strong>Rating:</strong> {fb.rating}</p>
                <p className="italic text-gray-600">
                    <strong>Feedback:</strong> {fb.feedbackText}
                </p>

                <div className="flex gap-3 mt-3">
                    <button
                        onClick={() => onEdit(index)}
                        className="px-4 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                    >
                        ✏️ Edit
                    </button>

                    <button
                        onClick={() => onDelete(index)}
                        className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>
            ))}
        </div>
    );
}

export default FeedbackList;