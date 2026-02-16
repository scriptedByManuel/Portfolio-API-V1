const Project = require("../models/Project");
const { deleteFile } = require("../utils/supabaseStorage");

const projectController = {
  getAllProjects: async (req, res) => {
    try {
      const projects = await Project.find();
      res.status(200).json({ data: projects });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getProject: async (req, res) => {
    try {
      const project = await Project.findOne({ slug: req.params.slug });
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.status(200).json({ data: project });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  createProject: async (req, res) => {
    try {
      const payload = req.body;
      const project = await Project.create(payload);
      res.status(201).json({ data: project });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  updateProject: async (req, res) => {
    try {
      const { id } = req.params;
      const payload = req.body;
      const project = await Project.findById(id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      Object.assign(project, payload);
      const updatedProject = await project.save();
      res.status(200).json({ data: updatedProject });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteProject: async (req, res) => {
    try {
      const { id } = req.params;
      const project = await Project.findByIdAndDelete(id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      if (project.image) {
        await deleteFile("project_images", project.image);
      }
      res.status(200).json({ data: project });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = projectController;
