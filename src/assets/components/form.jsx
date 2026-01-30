import { useState } from "react";
import FeedbackList from "./feedback";

function FeedbackForm() {
    const [feedback, setFeedback] = useState({
        name: '',
        email: '',
        course: '',
        semester: '',
        department: '',
        instructor: '',
        rating: '',
        feedbackText: '',
    });

    const [allFeedback, setAllFeedback] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [editIndex, setEditIndex] = useState(null);
    const [filter, setFilter] = useState("all");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFeedback(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!feedback.rating) {
            alert("Please select a rating");
            return;
        }

        if (editIndex !== null) {
            const updateFeedback = [...allFeedback];
            updateFeedback[editIndex] = feedback;
            setAllFeedback(updateFeedback);
            setEditIndex(null);
        } else {
            setAllFeedback(prev => [...prev, feedback]);
        }

        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);

        setFeedback({
            name: '',
            email: '',
            course: '',
            semester: '',
            department: '',
            instructor: '',
            rating: '',
            feedbackText: '',
        });
    };

    const handleEdit = (index) => {
        setFeedback(allFeedback[index]);
        setEditIndex(index);
    }

    const handleDelete = (index) => {
        if (!window.confirm("Are you sure you want to delete this feedback")) return;

        const updated = allFeedback.filter((_, i) => i !== index);
        setAllFeedback(updated);

        if (editIndex === index) {
            setEditIndex(null);
            setFeedback({
                name: '',
                email: '',
                course: '',
                semester: '',
                department: '',
                instructor: '',
                rating: '',
                feedbackText: '',
            });
        }
    };

    const filteredFeedbacks = allFeedback.filter((fb) => {
        if(filter === "4plus") {
            return fb.rating === "🙂" || fb.rating === "😍";
        }
        if(filter === "5") {
            return fb.rating === "😍";
        }
        return true;
    })

    const totalFeedbacks = allFeedback.length;

    return (
        <div className="min-h-screen bg-green-100 flex justify-center items-center p-6">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8">

                <h1 className="text-3xl font-bold text-green-700 text-center">
                    Student Feedback Portal
                </h1>

                <p className="text-center text-gray-600 mt-2">
                    📊 You have submitted <strong>{totalFeedbacks}</strong> feedback
                    {totalFeedbacks !== 1 && "s"}
                </p>

                {submitted && (
                    <p className="text-center text-green-600 font-semibold mt-3">
                        ✅ Feedback submitted successfully!
                    </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">

                    <div>
                        <label className="font-semibold">Name:</label>
                        <input
                            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Ali"
                            required
                            value={feedback.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="font-semibold">Email:</label>
                        <input
                            className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-green-400"
                            type="email"
                            name="email"
                            id="email"
                            placeholder="ali@gmail.com"
                            required
                            value={feedback.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="font-semibold">Course:</label>
                        <input
                            className="w-full mt-1 p-3 border rounded-lg"
                            type="text"
                            name="course"
                            id="course"
                            placeholder="Course Name"
                            required
                            value={feedback.course}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="font-semibold">Semester:</label>
                            <select
                                className="w-full mt-1 p-3 border rounded-lg"
                                name="semester"
                                id="semester"
                                value={feedback.semester}
                                onChange={handleChange}
                                required
                            >
                                <option value=""> Select Your Semester</option>
                                <option value="one">One</option>
                                <option value="two">Two</option>
                                <option value="three">Three</option>
                                <option value="four">Four</option>
                                <option value="five">Five</option>
                                <option value="six">Six</option>
                                <option value="seven">Seven</option>
                                <option value="eight">Eight</option>
                            </select>
                        </div>

                        <div>
                            <label className="font-semibold">Department:</label>
                            <select
                                className="w-full mt-1 p-3 border rounded-lg"
                                name="department"
                                id="department"
                                value={feedback.department}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Your Department</option>
                                <option value="Comuter Science">CS</option>
                                <option value="Software Engineering">SE</option>
                                <option value="Artifical Intelligence">AI</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="font-semibold">Intructor:</label>
                        <input
                            className="w-full mt-1 p-3 border rounded-lg"
                            type="text"
                            name="instructor"
                            id="instructor"
                            placeholder="Intructor Name"
                            required
                            value={feedback.instructor}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <p className="font-semibold">Give Rating:</p>
                        <div className="flex gap-4 text-3xl mt-2">
                            {["😡", "😕", "😐", "🙂", "😍"].map((emoji, index) => (
                                <span
                                    key={index}
                                    className={`cursor-pointer transition transform hover:scale-125 ${
                                        feedback.rating === emoji ? "scale-125" : ""
                                    }`}
                                    onClick={() =>
                                        setFeedback((prev) => ({
                                            ...prev,
                                            rating: emoji,
                                        }))
                                    }
                                >
                                    {emoji}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="font-semibold">Feedback:</label>
                        <textarea
                            className="w-full mt-1 p-3 border rounded-lg"
                            name="feedbackText"
                            id="feedbackText"
                            placeholder="Give Your Feedback...."
                            required
                            cols={50}
                            rows={5}
                            value={feedback.feedbackText}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-3 rounded-full font-semibold hover:bg-green-700 transition"
                    >
                        {editIndex !== null ? "Update Feedback" : "Submit Feedback"}
                    </button>
                </form>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="mt-6 p-2 border rounded-lg"
                >
                    <option value="all">Select All Feedback</option>
                    <option value="4plus">Show 4⭐ and Above</option>
                    <option value="5">Show Only 5⭐</option>
                </select>

                <hr className="my-6" />

                <FeedbackList
                    feedbacks={filteredFeedbacks}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
}

export default FeedbackForm;