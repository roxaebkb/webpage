// Access DOM elements
const button = document.getElementById("changeBtn");
const title = document.getElementById("title");
const text = document.getElementById("text");
const box = document.getElementById("box");

// Event Listener for button click
button.addEventListener("click", function() {
    title.textContent = "DOM Updated Successfully!";
    text.textContent = "You clicked the button.";
    document.body.style.backgroundColor = "lightblue";
});

// Event Listener for mouse over
box.addEventListener("mouseover", function() {
    box.style.backgroundColor = "red";
    box.textContent = "Mouse is over me!";
});

// Event Listener for mouse out
box.addEventListener("mouseout", function() {
    box.style.backgroundColor = "orange";
    box.textContent = "Hover over me!";
});