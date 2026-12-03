// tasks.js
// here is all the logic for the tasks (add, check, delete, sort)
// it does NOT touch the html, that is done in app.js

// our subjects with a color for each one
// for now they are fixed, maybe later the user can add own subjects
const SUBJECTS = [
  { name: "Mathematik", color: "#60a5fa" },
  { name: "Deutsch", color: "#f97316" },
  { name: "Englisch", color: "#a78bfa" },
  { name: "Französisch", color: "#f472b6" },
  { name: "Informatik", color: "#34d399" },
  { name: "Geschichte", color: "#facc15" },
  { name: "Biologie", color: "#4ade80" },
  { name: "Sport", color: "#fb7185" }
];

// the names of the weekdays, because getDay() only gives a number (0 = sunday)
const WEEKDAYS = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

// all our tasks are in this array
// we load them from the storage when the page starts
let tasks = loadTasks();

// finds the color for a subject, if we dont find it we use the normal accent color
function getSubjectColor(subjectName) {
  for (let i = 0; i < SUBJECTS.length; i++) {
    if (SUBJECTS[i].name === subjectName) {
      return SUBJECTS[i].color;
    }
  }
  return "#5eead4";
}

// makes a new task and saves it
function addTask(title, subject, dueDate, description) {
  let newTask = {
    // a simple id so we know which task is which (time + random number)
    id: Date.now().toString() + Math.floor(Math.random() * 1000),
    title: title,
    subject: subject,
    dueDate: dueDate, // looks like "2026-12-05"
    description: description,
    done: false,
    createdAt: Date.now()
  };

  tasks.push(newTask);
  saveTasks(tasks);
}

// switches a task between open and done
function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].done = !tasks[i].done;
    }
  }
  saveTasks(tasks);
}

// removes a task from the list
function deleteTask(id) {
  // filter keeps all tasks except the one with this id
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  saveTasks(tasks);
}

// turns "2026-12-05" into a real date
// i had to do it like this because new Date("2026-12-05") uses UTC time
// and then sometimes the date was one day wrong?? this way it uses our local time
function parseDate(dateString) {
  let parts = dateString.split("-");
  let year = Number(parts[0]);
  let month = Number(parts[1]) - 1; // months start at 0 in javascript (why??)
  let day = Number(parts[2]);
  return new Date(year, month, day);
}

// makes the date look nice, for example "Fr, 05.12.2026"
function formatDate(dateString) {
  let date = parseDate(dateString);
  let day = String(date.getDate()).padStart(2, "0");
  let month = String(date.getMonth() + 1).padStart(2, "0");
  let year = date.getFullYear();
  return WEEKDAYS[date.getDay()] + ", " + day + "." + month + "." + year;
}

// how many days until the task is due
// 0 = today, 1 = tomorrow, negative = too late
function daysUntil(dateString) {
  let today = new Date();
  // set the time to 0:00 so we only compare the days and not the hours
  today.setHours(0, 0, 0, 0);
  let due = parseDate(dateString);
  let difference = due.getTime() - today.getTime();
  // one day has 1000 * 60 * 60 * 24 milliseconds
  return Math.round(difference / (1000 * 60 * 60 * 24));
}

// sorts the tasks by due date, the earliest one comes first
function sortByDueDate(list) {
  // we make a copy with slice() so the original array doesnt change
  return list.slice().sort(function (a, b) {
    let difference = parseDate(a.dueDate) - parseDate(b.dueDate);
    // if two tasks have the same date the older one comes first
    if (difference === 0) {
      return a.createdAt - b.createdAt;
    }
    return difference;
  });
}

// gives back only the open tasks, sorted
function getOpenTasks() {
  let open = tasks.filter(function (task) {
    return task.done === false;
  });
  return sortByDueDate(open);
}

// gives back only the tasks of one subject
// if subject is empty ("") we just give back all of them
function filterBySubject(list, subject) {
  if (subject === "") {
    return list;
  }
  return list.filter(function (task) {
    return task.subject === subject;
  });
}

// counts the open tasks that are due in the next 2 days (or already too late)
function countDueSoon() {
  let count = 0;
  let open = getOpenTasks();
  for (let i = 0; i < open.length; i++) {
    if (daysUntil(open[i].dueDate) <= 2) {
      count++;
    }
  }
  return count;
}

// gives back only the done tasks, sorted
function getDoneTasks() {
  let done = tasks.filter(function (task) {
    return task.done === true;
  });
  return sortByDueDate(done);
}
