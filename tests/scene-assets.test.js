const assert = require('node:assert/strict');
const C = require('../core.js');

for (const id of C.CHAR_IDS) {
  const key = `scene_afterparty_${id}`;
  assert(C.listSlots().some(slot => slot.key === key), `${key} must be included in the build`);
  assert.deepEqual(C.sceneAssetKeys('afterparty_accept', id), [key, 'afterparty_accept']);
  const lateKey = `scene_late_night_${id}`;
  assert(C.listSlots().some(slot => slot.key === lateKey), `${lateKey} must be included in the build`);
  assert.deepEqual(C.sceneAssetKeys('late_night_accept', id), [lateKey, 'late_night_accept']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_promise_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('promise_accept', id), [key, 'promise_accept']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_fan_art_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_fan_art', id), [key, 'event_fan_art']);
}
assert.deepEqual(C.sceneAssetKeys('event_fan_art', 'unknown'), ['event_fan_art']);
for (const id of C.CHAR_IDS) {
  const key = `scene_slump_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_slump', id), [key, 'event_slump']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_junior_advice_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_junior_advice', id), [key, 'event_junior_advice']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_anti_comment_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_anti_comment', id), [key, 'event_anti_comment']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_sleepy_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_sleepy', id), [key, 'event_sleepy']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_afterparty_prompt_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_afterparty', id), [key, 'event_afterparty']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_late_night_prompt_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_late_night', id), [key, 'event_late_night']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_promise_prompt_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_promise', id), [key, 'event_promise']);
}
for (const id of C.CHAR_IDS) {
  const key = `scene_rainy_day_${id}`;
  assert(C.listSlots().some(slot => slot.key === key));
  assert.deepEqual(C.sceneAssetKeys('event_rainy_day', id), [key, 'event_rainy_day']);
}
console.log('scene asset selection: OK');
