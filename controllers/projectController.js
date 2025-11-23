const Project = require('../models/Project');

// GET /api/projects
const getProjects = async (req, res) => {
  const projects = await Project.find();
  res.status(200).json(projects);
};

// GET /api/projects/:id
const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if(!project) return res.status(404).json({ message: 'Project not found' });
  res.status(200).json(project);
};

// POST /api/projects (Protected)
const createProject = async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      user: req.user.id,
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT /api/projects/:id (Protected)
const updateProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json(updatedProject);
};

// DELETE /api/projects/:id (Protected)
const deleteProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  
  await project.remove();
  res.status(200).json({ id: req.params.id });
};

module.exports = { getProjects, getProjectById, createProject, updateProject, deleteProject };