// timetable-view.js
// this file shows the timetable on the page (tab "Stundenplan")
// it uses the logic from timetable.js and some functions from app.js
// (fillSubjectDropdown, makeBadge, checkField, askBeforeDelete, showToast)

const lessonForm = document.getElementById("lessonForm");
const lessonDay = document.getElementById("lessonDay");
const lessonStart = document.getElementById("lessonStart");
const lessonEnd = document.getElementById("lessonEnd");
const lessonSubject = document.getElementById("lessonSubject");
const lessonRoom = document.getElementById("lessonRoom");
const lessonStartError = document.getElementById("lessonStartError");
const lessonEndError = document.getElementById("lessonEndError");
const weekView = document.getElementById("weekView");

// puts monday to friday into the dropdown
function fillDayDropdown() {
  for (let i = 0; i < SCHOOL_DAYS.length; i++) {
    let option = document.createElement("option");
    option.value = SCHOOL_DAYS[i].number;
    option.textContent = SCHOOL_DAYS[i].name;
    lessonDay.appendChild(option);
  }
}

// makes the html for one lesson (one <li>)
function createLessonElement(lesson) {
  let li = document.createElement("li");
  // task-item gives us the colored line on the left (same like at the tasks)
  li.className = "list-group-item task-item d-flex align-items-center gap-3 py-2";
  li.style.setProperty("--subject-color", getSubjectColor(lesson.subject));

  let time = document.createElement("span");
  time.className = "fw-semibold text-nowrap";
  time.textContent = lesson.start + " – " + lesson.end;

  let textBox = document.createElement("div");
  textBox.className = "task-text flex-grow-1";
  textBox.appendChild(makeBadge(lesson.subject, "rounded-pill subject-badge"));

  // the room is optional so we only show it if there is one
  if (lesson.room) {
    let room = document.createElement("span");
    room.className = "small text-secondary ms-2";
    room.textContent = "Zimmer " + lesson.room;
    textBox.appendChild(room);
  }

  let deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-sm btn-outline-danger border-0";
  deleteBtn.textContent = "✕";
  deleteBtn.title = "Löschen";
  deleteBtn.setAttribute("aria-label", "Lektion löschen");
  deleteBtn.addEventListener("click", function () {
    askBeforeDelete("lesson", lesson.id, lesson.subject + " am " + getDayName(lesson.day) + " um " + lesson.start);
  });

  li.appendChild(time);
  li.appendChild(textBox);
  li.appendChild(deleteBtn);
  return li;
}

// gives back the name of a day, for example 1 -> "Montag"
function getDayName(number) {
  for (let i = 0; i < SCHOOL_DAYS.length; i++) {
    if (SCHOOL_DAYS[i].number === number) {
      return SCHOOL_DAYS[i].name;
    }
  }
  return "";
}

// draws the whole week new (one card for every day)
function renderTimetable() {
  weekView.innerHTML = "";

  // getDay() gives 0 = sunday, 1 = monday ... so we can compare it with our day numbers
  let today = new Date().getDay();

  for (let i = 0; i < SCHOOL_DAYS.length; i++) {
    let day = SCHOOL_DAYS[i];
    let dayLessons = getLessonsOfDay(day.number);

    let card = document.createElement("div");
    card.className = "card mb-3";
    // the card of today gets a turquoise border so you see it right away
    if (day.number === today) {
      card.classList.add("border-primary");
    }

    let header = document.createElement("div");
    header.className = "card-header d-flex justify-content-between align-items-center";

    let title = document.createElement("span");
    title.className = "fw-semibold";
    title.textContent = day.name;
    if (day.number === today) {
      title.appendChild(makeBadge("Heute", "text-bg-primary ms-2"));
    }
    header.appendChild(title);

    let count = document.createElement("span");
    count.className = "small text-secondary";
    if (dayLessons.length === 1) {
      count.textContent = "1 Lektion";
    } else {
      count.textContent = dayLessons.length + " Lektionen";
    }
    header.appendChild(count);
    card.appendChild(header);

    if (dayLessons.length === 0) {
      let empty = document.createElement("div");
      empty.className = "card-body py-2 small text-secondary fst-italic";
      empty.textContent = "Keine Lektionen eingetragen.";
      card.appendChild(empty);
    } else {
      let list = document.createElement("ul");
      list.className = "list-group list-group-flush";
      for (let j = 0; j < dayLessons.length; j++) {
        list.appendChild(createLessonElement(dayLessons[j]));
      }
      card.appendChild(list);
    }

    weekView.appendChild(card);
  }
}

// what happens when you click "Lektion speichern"
lessonForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let day = lessonDay.value;
  let start = lessonStart.value;
  let end = lessonEnd.value;
  let subject = lessonSubject.value;
  let room = lessonRoom.value.trim();

  // first the normal check if something is empty (checkField is in app.js)
  lessonStartError.textContent = "Startzeit fehlt.";
  lessonEndError.textContent = "Endzeit fehlt.";
  let dayOk = checkField(lessonDay, day);
  let startOk = checkField(lessonStart, start);
  let endOk = checkField(lessonEnd, end);
  let subjectOk = checkField(lessonSubject, subject);

  if (!dayOk || !startOk || !endOk || !subjectOk) {
    return;
  }

  // the value from the select is text ("1") but we save the day as number (1)
  day = Number(day);

  // the lesson cant end before it starts
  if (end <= start) {
    lessonEndError.textContent = "Muss nach der Startzeit sein.";
    lessonEnd.classList.add("is-invalid");
    return;
  }

  // two lessons at the same time is not possible
  let overlap = findOverlap(day, start, end);
  if (overlap !== null) {
    lessonEndError.textContent = "Überschneidet sich mit " + overlap.subject + " (" + overlap.start + " – " + overlap.end + ").";
    lessonEnd.classList.add("is-invalid");
    return;
  }

  addLesson(day, start, end, subject, room);

  // we keep the day so you can add the next lesson of the same day faster
  lessonStart.value = "";
  lessonEnd.value = "";
  lessonSubject.value = "";
  lessonRoom.value = "";
  lessonStart.focus();

  renderTimetable();
  showToast("Lektion gespeichert 😇");
});

// the red border goes away when you change something
lessonDay.addEventListener("change", function () {
  lessonDay.classList.remove("is-invalid");
});
lessonStart.addEventListener("change", function () {
  lessonStart.classList.remove("is-invalid");
  lessonEnd.classList.remove("is-invalid");
});
lessonEnd.addEventListener("change", function () {
  lessonEnd.classList.remove("is-invalid");
});
lessonSubject.addEventListener("change", function () {
  lessonSubject.classList.remove("is-invalid");
});

// this runs when the page is loaded
fillDayDropdown();
fillSubjectDropdown(lessonSubject);
renderTimetable();
