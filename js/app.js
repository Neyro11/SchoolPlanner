// app.js
// this file connects the html with the logic from tasks.js
// it shows the tasks on the page and listens for clicks
// for the modal and the toast we use the javascript from bootstrap

// get all the html elements we need
const form = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const subjectSelect = document.getElementById("subject");
const dueDateInput = document.getElementById("dueDate");
const descriptionInput = document.getElementById("description");
const filterSelect = document.getElementById("filterSubject");

const openList = document.getElementById("openList");
const doneList = document.getElementById("doneList");
const openEmpty = document.getElementById("openEmpty");
const doneEmpty = document.getElementById("doneEmpty");

const countOpen = document.getElementById("countOpen");
const countSoon = document.getElementById("countSoon");
const countDone = document.getElementById("countDone");
const badgeOpen = document.getElementById("badgeOpen");
const badgeDone = document.getElementById("badgeDone");

// bootstrap modal and toast (we have to make them with "new bootstrap..." first)
const deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));
const deleteModalTitle = document.getElementById("deleteModalLabel");
const deleteTaskName = document.getElementById("deleteTaskName");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const saveToast = new bootstrap.Toast(document.getElementById("saveToast"), { delay: 2000 });
const toastText = document.getElementById("toastText");

// here we remember what should be deleted when you click "Löschen" in the modal
// deleteType is "task" or "lesson" because we use the same modal for both
let deleteType = "";
let deleteId = null;

// opens the modal and asks if you really want to delete it
function askBeforeDelete(type, id, name) {
  deleteType = type;
  deleteId = id;
  if (type === "task") {
    deleteModalTitle.textContent = "Aufgabe löschen?";
  } else {
    deleteModalTitle.textContent = "Lektion löschen?";
  }
  deleteTaskName.textContent = name;
  deleteModal.show();
}

// shows the small green message bottom right
function showToast(text) {
  toastText.textContent = text;
  saveToast.show();
}

// shows the date of today at the top, like "Donnerstag, 26. November 2026"
function showToday() {
  let today = new Date();
  let text = today.toLocaleDateString("de-CH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  document.getElementById("todayText").textContent = text;
}

// puts all subjects from tasks.js into a dropdown
// we need it two times (form and filter) so the select is a parameter
function fillSubjectDropdown(select) {
  for (let i = 0; i < SUBJECTS.length; i++) {
    let option = document.createElement("option");
    option.value = SUBJECTS[i].name;
    option.textContent = SUBJECTS[i].name;
    select.appendChild(option);
  }
}

// makes a small bootstrap badge, for example the "Überfällig" one
function makeBadge(text, classes) {
  let badge = document.createElement("span");
  badge.className = "badge " + classes;
  badge.textContent = text;
  return badge;
}

// makes the html for one task (one <li> in the bootstrap list-group)
function createTaskElement(task) {
  let li = document.createElement("li");
  li.className = "list-group-item task-item d-flex align-items-start gap-3 py-3";
  // every subject has its own color for the left line and the badge
  li.style.setProperty("--subject-color", getSubjectColor(task.subject));

  // checkbox to mark as done (form-check-input is the bootstrap style)
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input mt-1 flex-shrink-0";
  checkbox.id = "check-" + task.id;
  checkbox.checked = task.done;
  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
    renderTasks();
  });

  // the middle part with title, description and date
  let textBox = document.createElement("div");
  textBox.className = "task-text flex-grow-1";
  if (task.done) {
    // opacity-50 is from bootstrap and makes it a bit see-through
    textBox.classList.add("opacity-50");
  }

  // we use a label so you can also click on the title to check it
  let title = document.createElement("label");
  title.className = "fw-semibold d-block text-break";
  title.htmlFor = checkbox.id;
  // we use textContent and not innerHTML so nobody can put html code in the title
  title.textContent = task.title;
  if (task.done) {
    title.classList.add("text-decoration-line-through");
  }
  textBox.appendChild(title);

  // only show the description if there is one
  if (task.description) {
    let desc = document.createElement("div");
    desc.className = "small text-secondary text-break";
    desc.textContent = task.description;
    textBox.appendChild(desc);
  }

  let meta = document.createElement("div");
  meta.className = "d-flex flex-wrap align-items-center gap-2 mt-2 small";

  meta.appendChild(makeBadge(task.subject, "rounded-pill subject-badge"));

  let date = document.createElement("span");
  date.className = "text-secondary";
  date.textContent = "Fällig: " + formatDate(task.dueDate);
  meta.appendChild(date);

  // show a warning if its due soon or already too late (only for open tasks)
  if (!task.done) {
    let days = daysUntil(task.dueDate);
    if (days < 0) {
      meta.appendChild(makeBadge("Überfällig!", "text-bg-danger"));
    } else if (days === 0) {
      meta.appendChild(makeBadge("Heute fällig", "text-bg-warning"));
    } else if (days === 1) {
      meta.appendChild(makeBadge("Morgen fällig", "bg-warning-subtle text-warning-emphasis"));
    }
  }

  textBox.appendChild(meta);

  // the x button to delete
  let deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-sm btn-outline-danger border-0";
  deleteBtn.textContent = "✕";
  deleteBtn.title = "Löschen";
  deleteBtn.setAttribute("aria-label", "Aufgabe löschen");
  deleteBtn.addEventListener("click", function () {
    // we dont delete it right away, first we ask with the bootstrap modal
    askBeforeDelete("task", task.id, task.title);
  });

  li.appendChild(checkbox);
  li.appendChild(textBox);
  li.appendChild(deleteBtn);
  return li;
}

// draws both lists new
// we call this every time something changes
function renderTasks() {
  // the numbers at the top always count ALL tasks, the filter is only for the lists
  let allOpen = getOpenTasks();
  let allDone = getDoneTasks();

  // only show the tasks of the subject that is chosen in the filter
  let subject = filterSelect.value;
  let openTasks = filterBySubject(allOpen, subject);
  let doneTasks = filterBySubject(allDone, subject);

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
  // d-none is the bootstrap class to hide something
  openEmpty.classList.toggle("d-none", openTasks.length > 0);
  doneEmpty.classList.toggle("d-none", doneTasks.length > 0);

  // other text when the list is only empty because of the filter
  if (subject === "") {
    openEmpty.textContent = "Keine offenen Aufgaben. Dein Schutzengel hat Pause 😇";
    doneEmpty.textContent = "Noch nichts erledigt.";
  } else {
    openEmpty.textContent = "Keine offenen Aufgaben in " + subject + ".";
    doneEmpty.textContent = "Nichts erledigt in " + subject + ".";
  }

  // update all the numbers (top = all tasks, badges at the lists = filtered)
  countOpen.textContent = allOpen.length;
  countSoon.textContent = countDueSoon();
  countDone.textContent = allDone.length;
  badgeOpen.textContent = openTasks.length;
  badgeDone.textContent = doneTasks.length;

  // when the tasks change the reminders can change too (renderReminders is in reminders.js)
  renderReminders();
}

// checks one field, if its empty it gets red (is-invalid is from bootstrap)
// gives back true if the field is ok
function checkField(input, value) {
  if (value === "") {
    input.classList.add("is-invalid");
    return false;
  }
  input.classList.remove("is-invalid");
  return true;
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

  // check all 3 fields (not with || because then it stops after the first one
  // and the other fields dont get red)
  let titleOk = checkField(titleInput, title);
  let subjectOk = checkField(subjectSelect, subject);
  let dateOk = checkField(dueDateInput, dueDate);

  if (!titleOk || !subjectOk || !dateOk) {
    return;
  }

  addTask(title, subject, dueDate, description);

  // make the form empty again for the next task
  form.reset();
  titleInput.focus();

  renderTasks();
  showToast("Aufgabe gespeichert 😇");
});

// when you start typing again the red border goes away
titleInput.addEventListener("input", function () {
  titleInput.classList.remove("is-invalid");
});
subjectSelect.addEventListener("change", function () {
  subjectSelect.classList.remove("is-invalid");
});
dueDateInput.addEventListener("change", function () {
  dueDateInput.classList.remove("is-invalid");
});

// when you click "Löschen" inside the modal
confirmDeleteBtn.addEventListener("click", function () {
  if (deleteType === "task") {
    deleteTask(deleteId);
    renderTasks();
  } else if (deleteType === "lesson") {
    // renderTimetable is in timetable-view.js
    deleteLesson(deleteId);
    renderTimetable();
  }
  deleteType = "";
  deleteId = null;
  deleteModal.hide();
});

// when you choose another subject in the filter we draw the lists new
filterSelect.addEventListener("change", function () {
  renderTasks();
});

// this runs when the page is loaded
showToday();
fillSubjectDropdown(subjectSelect);
fillSubjectDropdown(filterSelect);
renderTasks();
