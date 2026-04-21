// Simple helper function to validate a task title
// It checks that the title is not empty or just spaces
const isValidTitle = (title: string) => {
    return title.trim().length > 0;
};

// Group of tests related to task validation
describe("Task Validation", () => {

    // Test case: empty string should be invalid
    test("should return false for empty title", () => {
        expect(isValidTitle("")).toBe(false);
    });

    // Test case: string with only spaces should be invalid
    test("should return false for spaces only", () => {
        expect(isValidTitle("   ")).toBe(false);
    });

    // Test case: proper title should be valid
    test("should return true for valid title", () => {
        expect(isValidTitle("Do assignment")).toBe(true);
    });

});