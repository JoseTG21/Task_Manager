// Section 2: App State Variables
let tasks = [];

// Section 3: Cached Element References
const taskForm = document.getElementById("taskForm");
const taskTable = document.getElementById("taskTable");

// Section 4: Functions and Event Listeners
// Handle form submissions
function handleSubmission(event) {
  event.preventDefault();

  // Get form input values
  const taskName = document.getElementById('taskName').value;
  const taskDescription = document.getElementById('taskDescription').value;
  const taskDeadline = document.getElementById('taskDeadline').value;

  // Validate input fields
  if (!taskName || !taskDeadline) {
    alert('Task name and deadline are required!');
    return;
  }

  // Update the tasks array
  tasks.push({
    name: taskName,
    description: taskDescription,
    deadline: taskDeadline,
    completed: false
  });

  // Clear form fields
  taskForm.reset();

  // Render the table
  render();
}

// Render tasks in the table
function render() {
  taskTable.innerHTML = tasks.map((task, index) => `
    <tr ${task.completed ? 'style="text-decoration: line-through;"' : ''}>
      <td>${task.name}</td>
      <td>${task.description}</td>
      <td>${task.deadline}</td>
      <td><button onclick="markTaskComplete(${index})">Complete</button></td>
      <td><button onclick="removeTask(${index})">Remove</button></td>
    </tr>
  `).join('');
}

// Mark task as complete
function markTaskComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  render();
}

// Remove a task
function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

// Initialize the table
function init() {
  taskTable.innerHTML = ''; // Clear the table
  tasks = []; // Reset the tasks array
  render(); // Call the render function
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

// Call init when page loads
init();
