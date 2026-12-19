// הרצה (מתיקיית הפרויקט): node tests/canPlace.test.js
const { exampleBoard, canPlace } = require('../src/board.js');

let passed = 0, failed = 0;
function check(name, actual, expected) {
  if (actual === expected) { passed++; console.log('✅ ' + name); }
  else { failed++; console.log('❌ ' + name + ': קיבלתי ' + actual + ', ציפיתי ל-' + expected); }
}

// לוח עם 2 חשודים: Anna ב-(0,0), Ben ב-(2,2)
const b = { ...exampleBoard, people: { Anna: { row: 0, col: 0 }, Ben: { row: 2, col: 2 } } };
const empty = { ...exampleBoard, people: {} };

check('משבצת ריקה בלוח ריק', canPlace(empty, 1, 1), true);
check('כיסא לא חוסם', canPlace(empty, 2, 0), true);
check('מיטה לא חוסמת', canPlace(empty, 2, 3), true);
check('שולחן חוסם', canPlace(empty, 0, 1), false);
check('צמח חוסם', canPlace(empty, 1, 2), false);
check('מדף חוסם', canPlace(empty, 3, 1), false);
check('שורה מינוס 1 מחוץ ללוח', canPlace(empty, -1, 0), false);
check('עמודה 4 מחוץ ללוח', canPlace(empty, 0, 4), false);
check('אותה שורה כמו Anna', canPlace(b, 0, 3), false);
check('אותה עמודה כמו Ben', canPlace(b, 3, 2), false);
check('משבצת תפוסה', canPlace(b, 2, 2), false);
check('שורה ועמודה פנויות', canPlace(b, 1, 3), true);
check('שורה ועמודה פנויות 2', canPlace(b, 3, 3), true);

console.log(`\n${passed} עברו, ${failed} נכשלו`);
