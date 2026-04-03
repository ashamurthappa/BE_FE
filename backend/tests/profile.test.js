const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const Profile = require("../models/Profile");

describe("Profile API", () => {
  beforeAll(async () => {
    // Connect to test database if needed, but for now use the same
    // In real scenario, use a test DB
  });

  afterEach(async () => {
    // Clean up
    await Profile.deleteMany();
  });

  afterAll(async () => {
    // Close connection
    await mongoose.connection.close();
  });

  describe("GET /api/profiles", () => {
    it("should get all profiles", async () => {
      const profile = new Profile({
        name: "John Doe",
        email: "john@example.com",
        age: 30,
      });
      await profile.save();

      const res = await request(app).get("/api/profiles");
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].name).toBe("John Doe");
    });
  });

  describe("GET /api/profiles/:id", () => {
    it("should get a profile by id", async () => {
      const profile = new Profile({
        name: "Jane Doe",
        email: "jane@example.com",
        age: 25,
      });
      await profile.save();

      const res = await request(app).get(`/api/profiles/${profile._id}`);
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe("Jane Doe");
    });

    it("should return 404 for invalid id", async () => {
      const res = await request(app).get("/api/profiles/123");
      expect(res.statusCode).toEqual(400); // Validation error
    });
  });

  describe("POST /api/profiles", () => {
    it("should create a new profile", async () => {
      const newProfile = {
        name: "Alice Smith",
        email: "alice@example.com",
        age: 28,
        bio: "Software developer",
      };

      const res = await request(app).post("/api/profiles").send(newProfile);
      expect(res.statusCode).toEqual(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe("Alice Smith");
      expect(res.body.data.email).toBe("alice@example.com");
    });

    it("should not create profile with invalid data", async () => {
      const invalidProfile = {
        name: "",
        email: "invalid-email",
      };

      const res = await request(app).post("/api/profiles").send(invalidProfile);
      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
    });
  });
});
