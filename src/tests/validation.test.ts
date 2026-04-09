// Simple validation function
const isValidTitle = (title: string) => {
    return title.trim().length > 0;
};

describe("Task Validation", () => {

    test("should return false for empty title", () => {
        expect(isValidTitle("")).toBe(false);
    });

    test("should return false for spaces only", () => {
        expect(isValidTitle("   ")).toBe(false);
    });

    test("should return true for valid title", () => {
        expect(isValidTitle("Do assignment")).toBe(true);
    });

});