// Task 1: the student records now also have an email and a semester.
const tableBody = document.querySelector("#studentTable");
const statusMessage = document.querySelector("#status");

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

// Use jQuery to register the JSON loading event.
$("#loadJson").on("click", function () {
    $("#status").text("Loading JSON data...");

    $.ajax({
        url: "students.json",
        method: "GET",
        dataType: "json",

        success: function (data) {
            displayStudents(data.students);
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

        // Read the two new elements, <email> and <semester>, as well.
        const students = Array.from(
            xmlDocument.querySelectorAll("student")
        ).map(student => ({
            id: student.getAttribute("id"),
            name: student.querySelector("name").textContent,
            course: student.querySelector("course").textContent,
            email: student.querySelector("email").textContent,
            semester: student.querySelector("semester").textContent
        }));

        displayStudents(students);
        statusMessage.textContent = "XML data loaded successfully.";
    } catch (error) {
        statusMessage.textContent = `Error: ${error.message}`;
    }
});
