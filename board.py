# board.py: ייצוג הלוח + חידה 1

# חפצים שאי אפשר לעמוד עליהם (משבצת חסומה)
BLOCKING = {"table", "shelf", "plant"}

# לוח לדוגמה 4x4.
# rooms[row][col]   = באיזה חדר המשבצת
# objects[row][col] = איזה חפץ יש במשבצת (None = ריקה)
# people            = מי עומד איפה: { שם: (row, col) }
EXAMPLE_BOARD = {
    "size": 4,
    "rooms": [
        ["kitchen", "kitchen", "hall",    "hall"],
        ["kitchen", "kitchen", "hall",    "hall"],
        ["study",   "study",   "bedroom", "bedroom"],
        ["study",   "study",   "bedroom", "bedroom"],
    ],
    "objects": [
        [None,    "table", None,    None],
        [None,    None,    "plant", None],
        ["chair", None,    None,    "bed"],
        [None,    "shelf", None,    None],
    ],
    "people": {},
}


def can_place(board, row, col):
    """חידה 1: האם מותר להציב חשוד חדש במשבצת (row, col)?
    מחזירה True או False.
    """
    # TODO: חידה
    pass
