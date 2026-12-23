
// Открытие книги
function openBook() {
    document.getElementById("bookModal").style.display = "block";
}

// Закрытие книги
function closeBook() {
    document.getElementById("bookModal").style.display = "none";
}

// Закрытие при нажатии вне книги
document.getElementById("bookModal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeBook();
    }
});
