import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4">
        Personalized Roadmap Generator
      </h1>
      <button
        onClick={() => navigate("/generate")}
        className="bg-black text-white px-6 py-3 rounded-xl"
      >
        Generate Roadmap
      </button>
    </div>
  );
}