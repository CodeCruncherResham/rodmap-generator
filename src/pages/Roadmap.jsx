import { useApp } from "../context/AppContext";
import { useRoadmap } from "../hooks/useRoadmap";

export default function Roadmap() {
  const { goal, level } = useApp();
  const { data, loading } = useRoadmap(goal, level);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Your Roadmap</h2>

      <div className="grid gap-4">
        {data.map((item, index) => (
          <div
            key={index}
            className="p-4 border rounded-xl shadow-sm hover:shadow-md transition"
          >
            <h3 className="font-bold">{item.phase}</h3>
            <p>{item.title}</p>

            <p><b>Skills:</b> {item.skills.join(", ")}</p>
            <p><b>Projects:</b> {item.projects.join(", ")}</p>
            <p><b>Tools:</b> {item.tools.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}