const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const ownership = require("../middlewares/ownership.middleware");
const validate = require("../middlewares/validate.middleware");
const { createTaskSchema } = require("../validations/task.validation");
const ctrl = require("../controllers/task.controller");

router.use(auth);

router.post("/", validate(createTaskSchema), ctrl.createTask);
router.get("/", ctrl.getTasks);
router.get("/:id", ownership, ctrl.getTask);
router.put("/:id", ownership, ctrl.updateTask); // updated for full task updates
router.delete("/:id", ownership, ctrl.deleteTask); // owners or admin can delete

module.exports = router;
