import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Generator() {
  const { goal, setGoal, level, setLevel } = useApp();
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!goal || !level) return alert("Select all fields");
    navigate("/roadmap");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Generate Roadmap</h2>

      <select
        className="w-full p-2 mb-4 border rounded"
        onChange={(e) => setGoal(e.target.value)}
      >
        <option value="">Select Goal</option>
        <option value="web_development">Web Development</option>
        <option value="data_science">Data Science</option>
      </select>

      <select
        className="w-full p-2 mb-4 border rounded"
        onChange={(e) => setLevel(e.target.value)}
      >
        <option value="">Select Level</option>
        <option value="beginner">Beginner</option>
      </select>

      <button
        onClick={handleSubmit}
        className="bg-black text-white px-4 py-2 rounded w-full"
      >
        Generate
      </button>
    </div>
  );
}