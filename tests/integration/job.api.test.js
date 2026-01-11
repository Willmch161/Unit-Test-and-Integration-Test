const request = require("supertest");
const app = require("../../src/app");

describe("GET /api/jobs", () => {
    it("returns job list", async() => {
        const res = await request(app).get("/api/jobs");
        expect(res.statusCode).toBe(200);
    });
});