import { useEffect } from "react";
import { useState } from "react";
import api from "./api/axios";

const App = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get("/projects");
        const data = response.data.data;
        setProjects(data);
        console.log(data);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="w-2/3 flex gap-4">
        {projects.map((project) => (
          <div key={project._id} className="p-8 bg-black text-white rounded-sm">
            <h1 className="text-xl font-bold pb-2">Title: {project.title}</h1>
            <h2>Description: {project.description}</h2>
            <h2>Technologies: {project.technologies}</h2>
            <h2>Github: {project.github}</h2>
            <h2>Live: {project.live}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
