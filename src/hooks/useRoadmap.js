import { useEffect, useState } from "react";
import { getRoadmap } from "../services/roadmapService";

export const useRoadmap = (goal, level) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!goal || !level) return;

    setLoading(true);
    getRoadmap(goal, level).then((res) => {
      setData(res);
      setLoading(false);
    });
  }, [goal, level]);

  return { data, loading };
};