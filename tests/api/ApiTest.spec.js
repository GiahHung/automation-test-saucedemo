const { test, expect } = require("@playwright/test");

test.describe("API CRUD - Posts", () => {
  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      ignoreHTTPSErrors: true,
      baseURL: "https://jsonplaceholder.typicode.com",
      extraHTTPHeaders: {
        "Content-Type": "application/json",
      },
    });
  });

  // ================== GET ==================
  test("GET post", async () => {
    const res = await apiContext.get("/posts/1");

    console.log(await res.json());
    expect(res.status()).toBe(200);
  });

  // ================== POST (Create) ==================
  test("POST create post", async () => {
    const payload = {
      title: "Playwright API Test",
      body: "This is a post created by Playwright",
      userId: 1,
    };

    const res = await apiContext.post("/posts", {
      data: payload,
    });

    const body = await res.json();
    console.log(body);

    expect(res.status()).toBe(201);
    expect(body.title).toBe(payload.title);
  });

  // ================== PUT (Update) ==================
  test("PUT update post", async () => {
    const payload = {
      id: 1,
      title: "Updated title",
      body: "Updated body",
      userId: 1,
    };

    const res = await apiContext.put("/posts/1", {
      data: payload,
    });

    const body = await res.json();
    console.log(body);

    expect(res.status()).toBe(200);
    expect(body.title).toBe("Updated title");
  });

  // ================== DELETE ==================
  test("DELETE post", async () => {
    const res = await apiContext.delete("/posts/1");

    expect(res.status()).toBe(200);
  });
});
