const KEY = "lessons_data";

export const getLessons = () => {
  return JSON.parse(localStorage.getItem(KEY)) || {};
};

export const saveLessons = (data) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};

export const addLesson = (level, lesson) => {
  const data = getLessons();

  if (!data[level]) data[level] = [];

  data[level].push(lesson);

  saveLessons(data);
};

export const deleteLesson = (level, index) => {
  const data = getLessons();
  data[level].splice(index, 1);
  saveLessons(data);
};

export const updateLesson = (level, index, updated) => {
  const data = getLessons();
  data[level][index] = updated;
  saveLessons(data);
};