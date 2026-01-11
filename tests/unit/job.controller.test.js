const { listJobs } = require("../../src/controllers/job.controller");

test("listJobs function exists", () => {
    expect(typeof listJobs).toBe("function");
});