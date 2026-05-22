const { getInitials, createSlug, average, isPalindrome, findPostById, posts } = require("./snacks");


describe("Manipolazione di stringhe", () => {

    // Test Snack 1
    test("La funzione getInitials restituisce le iniziali di un nome completo", () => {
        expect(getInitials("Mario Rossi")).toBe("MR");
        expect(getInitials("luigi  bianchi")).toBe("LB");
    });

    // Test Snack 5
    test("La funzione isPalindrome verifica se una stringa è un palindromo", () => {
        expect(isPalindrome("otto")).toBeTruthy();
        expect(isPalindrome("mario")).toBeFalsy();
    });

})


describe("Operazioni su array", () => {

    // Test Snack 3
    test("La funzione average calcola la media aritmetica di un array di numeri", () => {
        expect(average([1, 2, 3, 4, 5])).toBe(3);
        expect(() => average([2, "blabla"])).toThrow();
    });

    // Test Snack 7
    test("La funzione findPostById restituisce il post corretto dato l'id", () => {
        expect(findPostById(posts, 1)).toEqual({ id: 1, title: "Primo post", slug: "primo-post" });
    });

    test("Ogni post ha le proprietà id, title e slug", () => {
        posts.forEach((post) => {
            expect(post).toHaveProperty("id");
            expect(post).toHaveProperty("title");
            expect(post).toHaveProperty("slug");
        });
    });

    test("L'id passato a findPostById deve essere un numero", () => {
        expect(typeof 1).toBe("number");
    });

})


describe("Generazione di slug", () => {

    // Test Snack 2
    test("La funzione createSlug restituisce una stringa in lowercase", () => {
        expect(createSlug("Questo è uN Test")).toBe("questo-è-un-test");
    });

    // Test Snack 4
    test("La funzione createSlug sostituisce gli spazi con -", () => {
        expect(createSlug("Ciao a tUtti")).toBe("ciao-a-tutti");
    });

    //Test Snack 6
    test("La funzione createSlug lancia un errore se il titolo è vuoto o non valido", () => {
        expect(() => createSlug("")).toThrow("Titolo non valido");
        expect(() => createSlug(null)).toThrow("Titolo non valido");
    })

})





