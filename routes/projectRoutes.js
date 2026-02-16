const expres = require("express");
const { getAllProjects, getProject, createProject, updateProject, deleteProject } = require("../controllers/projectController");
const projectValidation = require("../validation/project");
const errorMessage = require("../middlewares/errorMessage");
const authMiddleware = require("../middlewares/authMiddleware");
const router = expres.Router();

router.get('', getAllProjects)
router.get('/:slug', getProject)
router.post('', authMiddleware, projectValidation, errorMessage, createProject)
router.put('/:id', authMiddleware, projectValidation, errorMessage, updateProject)
router.delete('/:id', authMiddleware, deleteProject)

module.exports = router;