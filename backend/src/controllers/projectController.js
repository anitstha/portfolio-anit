// Temporary project data
const projects = [
    {
        id: 1,
        title: "Sochau",
        description: "IT company website",
        technologies: ["React", "Tailwind CSS", "Node.js"],
    },
    {
        id: 2,
        title: "ScholiX",
        description: "School showcase platform",
        technologies: ["React", "Express", "MongoDB"],
    },
];

// 1. Get all projects
export const getProjects = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Projects fetched successfully",
        data: projects,
    });
};

// 2. Create a new project
export const createProject = (req, res) => {
    const newProject = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        technologies: req.body.technologies,
    };

    projects.push(newProject);

    res.status(201).json({
        success: true,
        message: "Project created successfully",
        data: newProject,
    });
};

// 3. Update an existing project
export const updateProject = (req, res) => {
    const id = Number(req.params.id);

    // Find project by ID
    const project = projects.find((item) => item.id === id);

    // Check if project exists
    if (!project) {
        return res.status(404).json({
            success: false,
            message: "Project not found",
        });
    }

    // Update project information
    project.title = req.body.title;
    project.description = req.body.description;
    project.technologies = req.body.technologies;

    res.status(200).json({
        success: true,
        message: "Project updated successfully",
        data: project,
    });
};

// 4. Delete an existing project
export const deleteProject = (req, res) => {
    const id = Number(req.params.id);

    // Find project index by ID
    const projectIndex = projects.findIndex((item) => item.id === id);

    // Check if project exists
    if (projectIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Project not found",
        });
    }

    // Remove project from array
    projects.splice(projectIndex, 1);

    res.status(200).json({
        success: true,
        message: "Project deleted successfully",
    });
};