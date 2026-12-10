// reminders.js
// shows a reminder at the top when a task is due soon (Erinnerungen)
// and has the settings for it (on/off and how many days before)
// it comes BEFORE app.js because renderTasks() in app.js calls renderReminders()

const reminderBox = document.getElementById("reminderBox");
const reminderTitle = document.getElementById("reminderTitle");
const reminderList = document.getElementById("reminderList");
const reminderClose = document.getElementById("reminderClose");
const reminderBell = document.getElementById("reminderBell");
const reminderCount = document.getElementById("reminderCount");
const remindersOnSwitch = document.getElementById("remindersOn");
const remindDaysSelect = document.getElementById("remindDays");

let settings = loadSettings();

// if you click the x we hide the reminder until you open it again with the bell
// (we dont save this, after a reload you see it again, thats on purpose so you dont forget)
let reminderClosed = false;

// gives back all open tasks you should be reminded of
// overdue tasks are always in it, the others only if they are due in the next X days
function getReminderTasks() {
  let result = [];
  let open = getOpenTasks(); // already sorted by date
  for (let i = 0; i < open.length; i++) {
    if (daysUntil(open[i].dueDate) <= settings.daysBefore) {
      result.push(open[i]);
    }
  }
  return result;
}

// makes a text like "morgen fällig" or "seit 2 Tagen überfällig"
function reminderText(days) {
  if (days < -1) {
    return "seit " + (-days) + " Tagen überfällig";
  } else if (days === -1) {
    return "seit gestern überfällig";
  } else if (days === 0) {
    return "heute fällig";
  } else if (days === 1) {
    return "morgen fällig";
  } else {
    return "in " + days + " Tagen fällig";
  }
}

// draws the reminder box and the number at the bell new
function renderReminders() {
  // reminders are turned off in the settings -> hide everything
  if (!settings.remindersOn) {
    reminderBox.classList.add("d-none");
    reminderBell.classList.add("d-none");
    return;
  }

  let reminderTasks = getReminderTasks();
  reminderCount.textContent = reminderTasks.length;
  reminderBell.classList.remove("d-none");

  // nothing to remind or the user closed it -> no box
  if (reminderTasks.length === 0 || reminderClosed) {
    reminderBox.classList.add("d-none");
    return;
  }

  if (reminderTasks.length === 1) {
    reminderTitle.textContent = "Erinnerung: 1 Aufgabe ist bald fällig";
  } else {
    reminderTitle.textContent = "Erinnerung: " + reminderTasks.length + " Aufgaben sind bald fällig";
  }

  reminderList.innerHTML = "";
  for (let i = 0; i < reminderTasks.length; i++) {
    let task = reminderTasks[i];
    let li = document.createElement("li");

    let name = document.createElement("strong");
    name.textContent = task.title;
    li.appendChild(name);

    // textContent of a text node, so nobody can put html in it
    let days = daysUntil(task.dueDate);
    li.appendChild(document.createTextNode(" (" + task.subject + ") – " + reminderText(days)));
    reminderList.appendChild(li);
  }

  reminderBox.classList.remove("d-none");
}

// the x in the reminder box
reminderClose.addEventListener("click", function () {
  reminderClosed = true;
  renderReminders();
});

// the bell in the navbar opens the box again
reminderBell.addEventListener("click", function () {
  reminderClosed = false;
  renderReminders();
  // scroll up so you really see it (on the phone it could be out of the screen)
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== settings (in the bootstrap modal) =====

// puts the saved settings into the switch and the dropdown
function showSettings() {
  remindersOnSwitch.checked = settings.remindersOn;
  remindDaysSelect.value = String(settings.daysBefore);
  // when the reminders are off it makes no sense to choose the days
  remindDaysSelect.disabled = !settings.remindersOn;
}

// we save right away when something changes, so there is no extra save button
remindersOnSwitch.addEventListener("change", function () {
  settings.remindersOn = remindersOnSwitch.checked;
  saveSettings(settings);
  showSettings();
  renderReminders();
});

remindDaysSelect.addEventListener("change", function () {
  settings.daysBefore = Number(remindDaysSelect.value);
  saveSettings(settings);
  // when you change the days you probably want to see the new reminder
  reminderClosed = false;
  renderReminders();
});

// this runs when the page is loaded
showSettings();
renderReminders();
