// timetable.js
// here is the logic for the timetable (Stundenplan)
// a lesson has a weekday, a start time, an end time, a subject and maybe a room
// like tasks.js this file does NOT touch the html, that is in timetable-view.js

// the school days
// the number is the same like getDay() from javascript gives (1 = monday ... 5 = friday)
const SCHOOL_DAYS = [
  { number: 1, name: "Montag" },
  { number: 2, name: "Dienstag" },
  { number: 3, name: "Mittwoch" },
  { number: 4, name: "Donnerstag" },
  { number: 5, name: "Freitag" }
];

// all lessons are in this array, we load them when the page starts
let lessons = loadLessons();

// makes a new lesson and saves it
// day is a number (1-5), start and end look like "08:00"
function addLesson(day, start, end, subject, room) {
  let newLesson = {
    id: Date.now().toString() + Math.floor(Math.random() * 1000),
    day: day,
    start: start,
    end: end,
    subject: subject,
    room: room
  };

  lessons.push(newLesson);
  saveLessons(lessons);
}

// removes a lesson from the timetable
function deleteLesson(id) {
  lessons = lessons.filter(function (lesson) {
    return lesson.id !== id;
  });
  saveLessons(lessons);
}

// gives back all lessons of one day, sorted by the start time
// we can compare the times as text, "08:00" < "09:45" works because they always have 2 digits
function getLessonsOfDay(day) {
  let list = lessons.filter(function (lesson) {
    return lesson.day === day;
  });

  list.sort(function (a, b) {
    if (a.start < b.start) {
      return -1;
    }
    if (a.start > b.start) {
      return 1;
    }
    return 0;
  });

  return list;
}

// checks if a new lesson is at the same time like a lesson that is already there
// gives back the lesson that is in the way, or null if everything is ok
// two lessons overlap if the new one starts before the old one ends
// AND ends after the old one starts (took us a while to get this right)
function findOverlap(day, start, end) {
  let sameDay = getLessonsOfDay(day);
  for (let i = 0; i < sameDay.length; i++) {
    if (start < sameDay[i].end && end > sameDay[i].start) {
      return sameDay[i];
    }
  }
  return null;
}
