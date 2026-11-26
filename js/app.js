// app.js
// this file connects the html with the logic from tasks.js
// it shows the tasks on the page and listens for clicks

// get all the html elements we need
const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const subjectSelect = document.getElementById("subject");
const dueDateInput = document.getElementById("dueDate");
const descriptionInput = document.getElementById("description");
const formError = document.getElementById("formError");

const openList = document.getElementById("openList");
const doneList = document.getElementById("doneList");
const openEmpty = document.getElementById("openEmpty");
const doneEmpty = document.getElementById("doneEmpty");
const countOpen = document.getElementById("countOpen");
const countDone = document.getElementById("countDone");

// puts all subjects from tasks.js into the dropdown
function fillSubjectDropdown() {
  for (let i = 0; i < SUBJECTS.length; i++) {
    let option = document.createElement("option");
    option.value = SUBJECTS[i].name;
    option.textContent = SUBJECTS[i].name;
    subjectSelect.appendChild(option);
  }
}

// makes the html for one task (one <li>)
function createTaskElement(task) {
  let li = document.createElement("li");
  li.className = "task";
  if (task.done) {
    li.classList.add("done");
  }
  // every subject has its own color for the left border and the badge
  li.style.setProperty("--subject-color", getSubjectColor(task.subject));

  // checkbox to mark as done
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", "Als erledigt markieren");
  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
    renderTasks();
  });

  // the middle part with title, description and date
  let body = document.createElement("div");
  body.className = "task-body";

  let title = document.createElement("div");
  title.className = "task-title";
  // we use textContent and not innerHTML so nobody can put html code in the title
  title.textContent = task.title;
  body.appendChild(title);

  // only show the description if there is one
  if (task.description) {
    let desc = document.createElement("div");
    desc.className = "task-desc";
    desc.textContent = task.description;
    body.appendChild(desc);
  }

  let meta = document.createElement("div");
  meta.className = "task-meta";

  let badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = task.subject;
  meta.appendChild(badge);

  let date = document.createElement("span");
  date.textContent = "Fällig: " + formatDate(task.dueDate);
  meta.appendChild(date);

  // show a warning if its due today or already too late (only for open tasks)
  if (!task.done) {
    let days = daysUntil(task.dueDate);
    let hint = document.createElement("span");
    if (days < 0) {
      hint.className = "due-late";
      hint.textContent = "Überfällig!";
      meta.appendChild(hint);
    } else if (days === 0) {
      hint.className = "due-today";
      hint.textContent = "Heute fällig";
      meta.appendChild(hint);
    } else if (days === 1) {
      hint.className = "due-today";
      hint.textContent = "Morgen fällig";
      meta.appendChild(hint);
    }
  }

  body.appendChild(meta);

  // the x button to delete
  let deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "✕";
  deleteBtn.title = "Löschen";
  deleteBtn.setAttribute("aria-label", "Aufgabe löschen");
  deleteBtn.addEventListener("click", function () {
    // ask first so you dont delete something by accident
    if (confirm("Aufgabe \"" + task.title + "\" wirklich löschen?")) {
      deleteTask(task.id);
      renderTasks();
    }
  });

  li.appendChild(checkbox);
  li.appendChild(body);
  li.appendChild(deleteBtn);
  return li;
}

// draws both lists new
// we call this every time something changes
function renderTasks() {
  let openTasks = getOpenTasks();
  let doneTasks = getDoneTasks();

  // first make the lists empty, otherwise we have everything twice
  openList.innerHTML = "";
  doneList.innerHTML = "";

  for (let i = 0; i < openTasks.length; i++) {
    openList.appendChild(createTaskElement(openTasks[i]));
  }
  for (let i = 0; i < doneTasks.length; i++) {
    doneList.appendChild(createTaskElement(doneTasks[i]));
  }

  // show the "no tasks" text only when the list is empty
  openEmpty.style.display = openTasks.length === 0 ? "block" : "none";
  doneEmpty.style.display = doneTasks.length === 0 ? "block" : "none";

  // update the numbers at the top
  countOpen.textContent = openTasks.length;
  countDone.textContent = doneTasks.length;
}

// what happens when you click "Hinzufügen"
form.addEventListener("submit", function (event) {
  // stops the page from reloading (forms do that by default)
  event.preventDefault();

  // trim() removes spaces at the start and the end
  let title = titleInput.value.trim();
  let subject = subjectSelect.value;
  let dueDate = dueDateInput.value;
  let description = descriptionInput.value.trim();

  // check if everything important is filled in
  if (title === "" || subject === "" || dueDate === "") {
    formError.textContent = "Bitte Titel, Fach und Abgabetermin ausfüllen.";
    return;
  }

  formError.textContent = "";
  addTask(title, subject, dueDate, description);

  // make the form empty again for the next task
  form.reset();
  titleInput.focus();

  renderTasks();
});

// this runs when the page is loaded
fillSubjectDropdown();
renderTasks();
