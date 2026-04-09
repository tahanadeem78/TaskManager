test("basic test works", () => {
    const task = { id: 1, title: "Test Task" };

    expect(task.title).toBe("Test Task");
});