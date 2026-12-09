import test from "node:test";
import assert from "node:assert/strict";
import { calculateProgress, filterTasks, loadTasks, saveTasks } from "../app.js";

const sample = [
  { id:"1", title:"Learn JavaScript", category:"Learning", completed:true },
  { id:"2", title:"Build portfolio", category:"Project", completed:false },
  { id:"3", title:"Practice CSS", category:"Practice", completed:false }
];

test("calculates completion percentage", () => {
  assert.equal(calculateProgress(sample), 33);
  assert.equal(calculateProgress([]), 0);
});

test("filters active and completed tasks", () => {
  assert.deepEqual(filterTasks(sample, "active").map(task => task.id), ["2","3"]);
  assert.deepEqual(filterTasks(sample, "completed").map(task => task.id), ["1"]);
  assert.equal(filterTasks(sample, "all").length, 3);
});

test("saves and loads tasks from storage", () => {
  const values = new Map();
  const storage = { getItem:key => values.get(key) ?? null, setItem:(key,value) => values.set(key,value) };
  saveTasks(sample, storage);
  assert.deepEqual(loadTasks(storage), sample);
});

test("handles invalid stored JSON safely", () => {
  const storage = { getItem:() => "{bad json", setItem:() => {} };
  assert.deepEqual(loadTasks(storage), []);
});
