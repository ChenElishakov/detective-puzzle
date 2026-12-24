# הרצה: python test_can_place.py
from board import EXAMPLE_BOARD, can_place

passed = failed = 0


def check(name, actual, expected):
    global passed, failed
    if actual == expected:
        passed += 1
        print("✅", name)
    else:
        failed += 1
        print("❌", name, f": קיבלתי {actual}, ציפיתי ל-{expected}")


empty = {**EXAMPLE_BOARD, "people": {}}
# לוח עם 2 חשודים: Anna ב-(0,0), Ben ב-(2,2)
b = {**EXAMPLE_BOARD, "people": {"Anna": (0, 0), "Ben": (2, 2)}}

check("משבצת ריקה בלוח ריק", can_place(empty, 1, 1), True)
check("כיסא לא חוסם", can_place(empty, 2, 0), True)
check("מיטה לא חוסמת", can_place(empty, 2, 3), True)
check("שולחן חוסם", can_place(empty, 0, 1), False)
check("צמח חוסם", can_place(empty, 1, 2), False)
check("מדף חוסם", can_place(empty, 3, 1), False)
check("שורה מינוס 1 מחוץ ללוח", can_place(empty, -1, 0), False)
check("עמודה 4 מחוץ ללוח", can_place(empty, 0, 4), False)
check("אותה שורה כמו Anna", can_place(b, 0, 3), False)
check("אותה עמודה כמו Ben", can_place(b, 3, 2), False)
check("משבצת תפוסה", can_place(b, 2, 2), False)
check("שורה ועמודה פנויות", can_place(b, 1, 3), True)
check("שורה ועמודה פנויות 2", can_place(b, 3, 3), True)

print(f"\n{passed} עברו, {failed} נכשלו")
