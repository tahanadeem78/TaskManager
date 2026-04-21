// Basic test to check that Jest is working correctly
test("basic test works", () => {

    // Create a sample task object
    const task = { id: 1, title: "Test Task" };

    // Check that the title matches the expected value
    expect(task.title).toBe("Test Task");
});