// storage.js
// this file is only for saving and loading the tasks
// we use localStorage so the tasks are still there after you close the browser

// the name under which we save everything in the browser
const STORAGE_KEY = "ssp_tasks";

// gets all tasks from localStorage
// if there is nothing saved yet we just give back an empty list
function loadTasks() {
  let saved = null;

  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    // this can happen in private mode or something i think
    console.log("could not read from localStorage", e);
    return [];
  }

  if (saved === null) {
    return [];
  }

  // localStorage can only save text so we have to turn it back into an array
  try {
    let tasks = JSON.parse(saved);
    // just to be safe, if its not an array something is wrong
    if (!Array.isArray(tasks)) {
      return [];
    }
    return tasks;
  } catch (e) {
    console.log("the saved data is broken, starting with empty list", e);
    return [];
  }
}

// saves the whole task list into localStorage
function saveTasks(tasks) {
  try {
    // turn the array into text (JSON) because localStorage only takes strings
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.log("could not save the tasks :(", e);
  }
}

// ===== timetable =====
// the timetable gets its own name in localStorage so it doesnt mix with the tasks
const LESSONS_KEY = "ssp_lessons";

// loads the lessons of the timetable
// (its almost the same like loadTasks, maybe we make one function for both later)
function loadLessons() {
  let saved = null;

  try {
    saved = localStorage.getItem(LESSONS_KEY);
  } catch (e) {
    console.log("could not read the timetable from localStorage", e);
    return [];
  }

  if (saved === null) {
    return [];
  }

  try {
    let lessons = JSON.parse(saved);
    if (!Array.isArray(lessons)) {
      return [];
    }
    return lessons;
  } catch (e) {
    console.log("the saved timetable is broken, starting with empty list", e);
    return [];
  }
}

// saves all lessons into localStorage
function saveLessons(lessons) {
  try {
    localStorage.setItem(LESSONS_KEY, JSON.stringify(lessons));
  } catch (e) {
    console.log("could not save the timetable :(", e);
  }
}
