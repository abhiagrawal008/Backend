// Part B: DOM Manipulation (4.2 - 4.8)
// Each section is inside its own { } block so the same variable names
// (for example `container`) can be used again in a later section.

// ---------- 4.2 Selecting Elements ----------
{
    // getElementById
    const container = document.getElementById("container");

    // getElementsByClassName
    const paragraphs = document.getElementsByClassName("text");
    console.log(paragraphs.length); // 2

    // querySelector — returns first match
    const firstPara = document.querySelector(".text");

    // querySelectorAll — returns all matches
    const allParas = document.querySelectorAll(".text");
    allParas.forEach(p => console.log(p.textContent));
}

// ---------- 4.3 Modifying Content ----------
{
    const heading = document.querySelector("h1");

    // textContent — plain text only
    heading.textContent = "New Heading";

    // innerHTML — parses HTML tags
    heading.innerHTML = "<em>Italic Heading</em>";

    // innerText — respects CSS styling (visible text)
    heading.innerText = "Visible Text";
}

// ---------- 4.4 Modifying Attributes ----------
{
    const link = document.querySelector("a");

    // Get attribute
    console.log(link.getAttribute("href"));

    // Set attribute
    link.setAttribute("href", "https://example.com");
    link.setAttribute("target", "_blank");

    // Remove attribute
    link.removeAttribute("target");

    // Direct property access
    link.href = "https://example.com";
}

// ---------- 4.5 Modifying Styles ----------
{
    const box = document.querySelector(".box");

    // Inline styles (camelCase for CSS properties)
    box.style.backgroundColor = "blue";
    box.style.fontSize = "20px";
    box.style.marginTop = "10px";

    // Adding/removing CSS classes (preferred approach)
    box.classList.add("highlight");
    box.classList.remove("hidden");
    box.classList.toggle("active"); // adds if absent, removes if present
    console.log(box.classList.contains("active")); // true/false
}

// ---------- 4.6 Creating and Adding Elements ----------
{
    // Create element
    const newDiv = document.createElement("div");
    newDiv.textContent = "I am new!";
    newDiv.classList.add("card");

    // Append to parent
    const container = document.getElementById("container");
    container.appendChild(newDiv);

    // Insert before a specific child
    const firstChild = container.firstElementChild;
    container.insertBefore(newDiv, firstChild);

    // Modern insertion methods
    container.append(newDiv);       // inserts at end (can accept strings)
    container.prepend(newDiv);      // inserts at beginning
    firstChild.before(newDiv);      // inserts before
    firstChild.after(newDiv);       // inserts after
}

// ---------- 4.7 Removing Elements ----------
{
    const element = document.querySelector(".remove-me");

    // Old way
    element.parentNode.removeChild(element);

    // Modern way
    element.remove();
}

// ---------- 4.8 Traversing the DOM ----------
{
    const item = document.querySelector(".item");

    // Parent
    item.parentElement;

    // Children
    item.children;          // HTMLCollection of element children
    item.firstElementChild; // First child element
    item.lastElementChild;  // Last child element

    // Siblings
    item.nextElementSibling;
    item.previousElementSibling;
}
