// 5.8 stopPropagation() and preventDefault()

// Outer listener from 5.7, kept here to show that the click no longer reaches it
document.getElementById("outer").addEventListener("click", () => {
    console.log("Outer clicked");
});

document.getElementById("inner").addEventListener("click", (event) => {
    event.stopPropagation(); // Stops bubbling to outer
    console.log("Inner clicked");
});

// preventDefault — stops default browser behavior
document.querySelector("a").addEventListener("click", (event) => {
    event.preventDefault(); // Prevents navigation
    console.log("Link clicked but not followed");
});
