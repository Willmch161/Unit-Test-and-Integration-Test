const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const ctrl = require("../controllers/job.controller");

router.get("/", ctrl.listJobs);
router.get("/:id", ctrl.jobDetail);

module.exports = router;