import data from "../data/roadmaps.json";

export const getRoadmap = async (goal, level) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data[goal]?.[level] || []);
    }, 500);
  });
};