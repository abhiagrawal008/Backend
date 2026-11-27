// Task 2: filter the displayed records by name without sending another request.
const tableBody = document.querySelector("#studentTable");
const statusMessage = document.querySelector("#status");
const searchBox = document.querySelector("#search");

// Records from the last JSON or XML request. The search filters this array.
let loadedStudents = [];

// Build table rows from trusted data using textContent.
function displayStudents(students) {
    tableBody.replaceChildren();

    students.forEach(student => {
        const row = document.createElement("tr");

        [student.id, student.name, student.course, student.email, student.semester].forEach(value => {
            const cell = document.createElement("td");

            // textContent treats values as text rather than HTML.
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
}

// Return the loaded students whose name contains the search text (case-insensitive).
function filterByName() {
    const searchText = searchBox.value.trim().toLowerCase();

    return loadedStudents.filter(student =>
        student.name.toLowerCase().includes(searchText)
    );
}

// Save the received records, then show only those that match the current search.
function showLoadedStudents(students) {
    loadedStudents = students;
    displayStudents(filterByName());
}

// Filter on every keystroke. No request is sent here.
searchBox.addEventListener("input", () => {
    if (loadedStudents.length === 0) {
        statusMessage.textContent = "Load the student data first.";
        return;
    }

    const matches = filterByName();
    displayStudents(matches);
    statusMessage.textContent = `Showing ${matches.length} of ${loadedStudents.length} students.`;
});

// Use jQuery to register the JSON loading event.
$("#loadJson").on("click", function () {
    $("#status").text("Loading JSON data...");

    $.ajax({
        url: "students.json",
        method: "GET",
        dataType: "json",

        success: function (data) {
            showLoadedStudents(data.students);
            $("#status").text("JSON data loaded using jQuery.");
        },

        error: function (xhr, status, error) {
            $("#status").text(`Request failed: ${error || status}`);
        }
    });
});

// Fetch XML data and parse its document structure.
document.querySelector("#loadXml").addEventListener("click", async () => {
    statusMessage.textContent = "Loading XML data...";

    try {
        const response = await fetch("students.xml");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const xmlText = await response.text();
        const xmlDocument = new DOMParser().parseFromString(
            xmlText,
            "application/xml"
        );

        if (xmlDocument.querySelector("parsererror")) {
            throw new Error("The XML document is invalid.");
        }

        const students = Array.from(
            xmlDocument.querySelectorAll("student")
        ).map(student => ({
            id: student.getAttribute("id"),
            name: student.querySelector("name").textContent,
            course: student.querySelector("course").textContent,
            email: student.querySelector("email").textContent,
            semester: student.querySelector("semester").textContent
        }));

        showLoadedStudents(students);
        statusMessage.textContent = "XML data loaded successfully.";
    } catch (error) {
        statusMessage.textContent = `Error: ${error.message}`;
    }
});
