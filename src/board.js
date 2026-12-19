// board.js: ייצוג הלוח + חידה 1

// חפצים שאי אפשר לעמוד עליהם (משבצת חסומה)
const BLOCKING = ['table', 'shelf', 'plant'];

// לוח לדוגמה 4x4.
// rooms[row][col]   = באיזה חדר המשבצת
// objects[row][col] = איזה חפץ יש במשבצת (null = ריקה)
// people            = מי עומד איפה: { שם: { row, col } }
const exampleBoard = {
  size: 4,
  rooms: [
    ['kitchen', 'kitchen', 'hall',    'hall'],
    ['kitchen', 'kitchen', 'hall',    'hall'],
    ['study',   'study',   'bedroom', 'bedroom'],
    ['study',   'study',   'bedroom', 'bedroom'],
  ],
  objects: [
    [null,    'table', null,    null],
    [null,    null,    'plant', null],
    ['chair', null,    null,    'bed'],
    [null,    'shelf', null,    null],
  ],
  people: {},
};

// חידה 1: canPlace
// קלט:  board, row, col
// פלט:  true אם מותר להציב חשוד חדש במשבצת (row, col), אחרת false
// מותר רק אם כל התנאים מתקיימים:
//   1. המשבצת בתוך הלוח (0 עד size-1)
//   2. אין במשבצת חפץ חוסם (מתוך BLOCKING)
//   3. אף אחד ב-board.people לא עומד באותה שורה
//   4. אף אחד ב-board.people לא עומד באותה עמודה
// רמז לשימוש: Object.values(board.people) מחזיר מערך של { row, col }
function canPlace(board, row, col) {
  // TODO: חידה
}

module.exports = { BLOCKING, exampleBoard, canPlace };
