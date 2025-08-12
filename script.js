function showPopup(message) {
    const popup = 
    document.getElementById("popup-message");

    popup.textContent = message;
    popup.classList.add("show");


    setTimeout(()  => {
        popup.classList.remove("show");
    }, 3000);
}


document.querySelectorAll(".fav-btn").forEach(button => {
    let bookName = button.getAttribute("data-book");

    // If already favorited in localStorage, set button state
    if (localStorage.getItem(bookName) === "favorited") {
        button.innerHTML = "❤️ Favorited";
        button.classList.add("favorited");
    }

    // Click event to toggle favorite status
    button.addEventListener("click", function () {
        if (this.classList.contains("favorited")) {
            // Remove from favorites
            this.innerHTML = "❤ Add to Favorites";
            this.classList.remove("favorited");
            localStorage.removeItem(bookName);
            showPopup(`"${bookName}" removed from favorites ❌`);
        } else {
            // Add to favorites
            this.innerHTML = "❤️ Favorited";
            this.classList.add("favorited");
            localStorage.setItem(bookName, "favorited");
            showPopup(`"${bookName}" Added to Favorites ❤️`);
        }
    });
});




// ----- FAVORITES SYSTEM -----
document.querySelectorAll(".fav-btn").forEach(button => {
    let bookName = button.getAttribute("data-book");

    if (localStorage.getItem(bookName) === "favorited") {
        button.innerHTML = "❤️ Favorited";
        button.classList.add("favorited");
    }

    button.addEventListener("click", function () {
        if (this.classList.contains("favorited")) {
            this.innerHTML = "❤ Add to Favorites";
            this.classList.remove("favorited");
            localStorage.removeItem(bookName);
            showPopup(`"${bookName}" removed from favorites ❌`);
        } else {
            this.innerHTML = "❤️ Favorited";
            this.classList.add("favorited");
            localStorage.setItem(bookName, "favorited");
            showPopup(`"${bookName}" Added to Favorites ❤️`);
        }
    });
});

// ----- BOOK DATA -----
const books = [
    { name: "White Nights", image: "https://i.pinimg.com/736x/e4/9a/3c/e49a3c3938fd092dc9a98394223f9c6f.jpg", description: "Fyodor Dostoyevsky's exploration of morality, guilt and redemption." },
    { name: "Metamorphosis", image: "https://i.pinimg.com/1200x/07/f6/c7/07f6c77dd59caa6a538fcc15e7f3b35a.jpg", description: "Franz Kafka's haunting tale of transformation and alienation." },
    { name: "A Thousand Splendid Suns", image: "https://i.pinimg.com/1200x/1e/6f/05/1e6f0500806eb8e991f8eb7c1f005b29.jpg", description: "A moving story about love, loss and resilience by Khalid Hosseini." },
    { name: "The Art of being Alone", image: "https://i.pinimg.com/1200x/97/de/8c/97de8c0c0fec7d0e882d575bda7d1152.jpg", description: "A thoughtful exploration by Renuka Gavrani on finding comfort in solitude." },
    { name: "Never Lie", image: "https://i.pinimg.com/736x/6a/a9/df/6aa9df7c16bbea9e91b306d56e87488e.jpg", description: "A tense psychological thriller by Freida McFadden, with chilling secrets." },
    { name: "It Ends With Us", image: "https://i.pinimg.com/1200x/dd/d1/6b/ddd16b2a048516ac4417257ef4be0ba8.jpg", description: "Colleen Hoover's emotional romance about love and strength." }
];

// ----- LIVE SEARCH -----
const searchBar = document.getElementById("searchBar");
const searchResults = document.getElementById("searchResults");

searchBar.addEventListener("input", function () {
    let query = this.value.toLowerCase(); // FIXED LINE
    searchResults.innerHTML = "";

    if (query.trim() === "") return;

    const filteredBooks = books.filter(book =>
        book.name.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
    );

    filteredBooks.forEach(book => {
        let resultItem = document.createElement("div");
        resultItem.textContent = book.name;

        resultItem.addEventListener("click", function () {
            localStorage.setItem("selectedBook", JSON.stringify(book));
            window.location.href = "details.html";
        });

        searchResults.appendChild(resultItem);
    });
});

// ----- FILTER EXISTING BOOK CARDS -----
document.getElementById("searchBar").addEventListener("keyup", function () {
    let filter = this.value.toLowerCase();
    let bookCards = document.getElementsByClassName("book");

    for (let i = 0; i < bookCards.length; i++) {
        let text = bookCards[i].textContent.toLowerCase();
        bookCards[i].style.display = text.includes(filter) ? "" : "none";
    }
});
















