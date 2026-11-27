// Task 4: retrieve the course directory (courses.json) with AJAX and show it in a table.
const courseTable = document.querySelector("#courseTable");
const statusMessage = document.querySelector("#status");

// Build one table row per course using textContent.
function displayCourses(courses) {
    courseTable.replaceChildren();

    courses.forEach(course => {
        const row = document.createElement("tr");

        [course.code, course.name, course.department, course.duration].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        courseTable.appendChild(row);
    });
}

// Fetch the JSON file without reloading the webpage.
document.querySelector("#loadCourses").addEventListener("click", async () => {
    statusMessage.textContent = "Loading courses...";

    try {
        const response = await fetch("courses.json");

        // fetch() does not reject automatically for HTTP 404 or 500.
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        displayCourses(data.courses);
        statusMessage.textContent = `${data.courses.length} courses loaded successfully.`;
    } catch (error) {
        statusMessage.textContent = `Error: ${error.message}`;
    }
});
