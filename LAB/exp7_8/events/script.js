// Part C: Event Handling (5.2, 5.4 - 5.7, 5.9)
// 5.8 is on its own page (stop-propagation.html) because its stopPropagation()
// on #inner would stop the bubbling that 5.7 demonstrates.
// Each section is inside its own { } block so `btn` can be declared more than once.

// ---------- 5.2 Three Ways to Attach Event Handlers ----------
// Method 1: HTML attribute (not recommended) -> onclick="alert('Clicked!')" in index.html

// Method 2: DOM property
{
    const btn = document.querySelector("button");
    btn.onclick = function() {
        alert("Clicked!");
    };
    // Only one handler allowed — overwrites previous
}

// Method 3: addEventListener() (recommended)
{
    const btn = document.querySelector("button");
    btn.addEventListener("click", function() {
        alert("Clicked!");
    });

    // Multiple listeners supported
    btn.addEventListener("click", () => console.log("Second handler"));
}

// ---------- 5.4 The Event Object ----------
{
    document.querySelector("button").addEventListener("click", function(event) {
        console.log(event.type);       // "click"
        console.log(event.target);     // Element that triggered event
        console.log(event.clientX);    // Mouse X coordinate
        console.log(event.clientY);    // Mouse Y coordinate
        console.log(event.timeStamp);  // Time since page load
    });
}

// ---------- 5.5 Keyboard Events ----------
{
    document.addEventListener("keydown", (event) => {
        console.log(`Key pressed: ${event.key}`);
        console.log(`Code: ${event.code}`);
        console.log(`Ctrl pressed: ${event.ctrlKey}`);
        console.log(`Shift pressed: ${event.shiftKey}`);
    });
}

// ---------- 5.6 Form Events ----------
{
    const form = document.getElementById("myForm");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Prevents page reload
        const username = document.getElementById("username").value;
        console.log(`Submitted: ${username}`);
    });

    // Input event — fires on every keystroke
    document.getElementById("username").addEventListener("input", (e) => {
        console.log(`Current value: ${e.target.value}`);
    });
}

// ---------- 5.7 Event Bubbling and Capturing ----------
{
    document.getElementById("outer").addEventListener("click", () => {
        console.log("Outer clicked");
    });

    document.getElementById("inner").addEventListener("click", () => {
        console.log("Inner clicked");
    });

    // Clicking the button logs:
    // "Inner clicked"
    // "Outer clicked"  ← because of bubbling
}

// ---------- 5.9 Event Delegation ----------
{
    document.getElementById("taskList").addEventListener("click", (event) => {
        if (event.target.tagName === "LI") {
            event.target.classList.toggle("done");
            console.log(`Clicked: ${event.target.textContent}`);
        }
    });
}
