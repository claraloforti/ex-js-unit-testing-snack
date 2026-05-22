// Snack 1
// La funzione getInitials restituisce le iniziali di un nome completo
function getInitials(fullName) {
    return fullName
        .split(" ").filter(stringa => stringa !== "")
        .map((word) => word[0].toUpperCase())
        .join("");
}

// Snack 2
// La funzione createSlug restituisce una stringa in lowercase
function createSlug(title) {
    if (!title) {
        throw new Error("Titolo non valido")
    }
    return title.toLowerCase().replaceAll(" ", "-");
}

// Snack 3
// La funzione average calcola la media aritmetica di un array di numeri
function average(numbers) {
    numbers.forEach(number => {
        if (isNaN(number)) {
            throw new Error("Average accetta solo numeri")
        }
    })
    return numbers.reduce((acc, num) => acc + num, 0) / numbers.length;
}

// Snack 5
// La funzione isPalindrome verifica se una stringa è un palindromo
function isPalindrome(string) {
    const reversed = string.split("").reverse().join("");
    return string === reversed;
}


// Snack 7
const posts = [
    { id: 1, title: "Primo post", slug: "primo-post" },
    { id: 2, title: "Secondo post", slug: "secondo-post" },
    { id: 3, title: "Terzo post", slug: "terzo-post" },
];
// La funzione findPostById restituisce il post corretto dato l'array di post e l'id
function findPostById(posts, id) {
    if (typeof id !== "number") {
        throw new Error("L'id deve essere un numero");
    }
    for (const post of posts) {
        if (!post.id || !post.title || !post.slug) {
            throw new Error("Il post non è formato nel modo corretto");
        }
    }
    return posts.find(post => post.id === id);
}


module.exports = { getInitials, createSlug, average, isPalindrome, findPostById, posts };