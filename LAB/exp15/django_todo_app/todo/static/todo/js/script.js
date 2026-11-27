// Loaded from base.html with the static tag, so it runs on every page.
document.addEventListener("DOMContentLoaded", function () {
    // Put the cursor in the task title box on the Add Task page.
    const titleInput = document.querySelector("#title");
    if (titleInput) {
        titleInput.focus();
    }

    // Ask before following a Delete link.
    document.querySelectorAll("a.delete-link").forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (!window.confirm("Delete this task?")) {
                event.preventDefault();
            }
        });
    });

    console.log("To-Do App script.js loaded from the static folder.");
});
