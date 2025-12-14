// STEP 3: Get DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// STEP 4: Add new task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = taskText;    

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.style.cursor="pointer"
  deleteBtn.style.backgroundColor = "#dc3545";
  deleteBtn.style.padding = "8px 8px 8px 8px";
  deleteBtn.style.borderRadius = "4px";
  deleteBtn.style.border = "none";
  deleteBtn.style.color = "white";
  deleteBtn.style.margin = "5px";

  // Append delete button to task
  li.appendChild(deleteBtn);
  taskList.appendChild(li);


  // Clear input
  taskInput.value = "";

  // Delete function
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });
}

addBtn.addEventListener("click", addTask);

// // STEP 5: Attach event listener

// function addTodoItem(taskText) {
//   const listItem = document.createElement('li');
//   const taskSpan = document.createElement('span');
//   taskSpan.textContent = taskText;

//   const editButton = document.createElement('button');
//   editButton.textContent = 'Edit';
//   editButton.className = 'edit-btn'; // Add a class for styling/selection

//   listItem.appendChild(taskSpan);
//   listItem.appendChild(editButton);
//   document.getElementById('todo-list').appendChild(listItem);
// }

// document.getElementById('todo-list').addEventListener('click', function(event) {
//   if (event.target.classList.contains('edit-btn')) {
//     const listItem = event.target.closest('li');
//     const taskSpan = listItem.querySelector('span');

//     // Make the span content editable
//     taskSpan.contentEditable = true;
//     taskSpan.focus(); // Focus on the editable content
//     taskSpan.style.backgroundColor = '#f0f0f0'; // Optional: highlight editable area

//     // Change the "Edit" button to a "Save" button
//     event.target.textContent = 'Save';
//     event.target.classList.remove('edit-btn');
//     event.target.classList.add('save-btn');
//   }
// });

// document.getElementById('todo-list').addEventListener('click', function(event) {
//   if (event.target.classList.contains('save-btn')) {
//     const listItem = event.target.closest('li');
//     const taskSpan = listItem.querySelector('span');

//     // Make the span non-editable
//     taskSpan.contentEditable = false;
//     taskSpan.style.backgroundColor = ''; // Remove highlight

//     // Change the "Save" button back to an "Edit" button
//     event.target.textContent = 'Edit';
//     event.target.classList.remove('save-btn');
//     event.target.classList.add('edit-btn');

//     // Optional: Update the task in your data structure (e.g., an array of tasks)
//     // If you have a data structure, you'd find the corresponding task and update its text.
//   }
// });