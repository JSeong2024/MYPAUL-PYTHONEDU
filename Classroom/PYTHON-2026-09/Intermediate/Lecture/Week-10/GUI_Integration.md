# GUI와 파일 조회 기능 연결하기

<p align="center"><a href="./README.md">← Week 10</a></p>

---

Week 09에서는 Tkinter의 위젯과 이벤트를 학습했습니다. 이번에는 사용자의 동작에 따라 데이터를 가져오고 화면에 표시하는 방법을 살펴봅니다.

## 1. 폴더 선택하기

`filedialog.askdirectory()`는 폴더 선택 창을 열고 선택한 폴더의 경로를 반환합니다.

```python
import tkinter as tk
from tkinter import filedialog

def choose_folder():
    folder = filedialog.askdirectory()

    if folder:
        label.config(text=folder)

root = tk.Tk()
root.title("폴더 선택")
root.geometry("480x150")

tk.Button(root, text="폴더 선택", command=choose_folder).pack(pady=15)
label = tk.Label(root, text="선택한 폴더가 없습니다.", wraplength=440)
label.pack()

root.mainloop()
```

폴더 선택을 취소하면 빈 문자열이 반환됩니다. 이전에 선택한 폴더가 있다면 취소하더라도 그대로 유지하는 것이 좋습니다.

## 2. 여러 정보를 표에 표시하기

`ttk.Treeview`를 사용하면 여러 열로 구성된 목록을 표시할 수 있습니다. 아래 예제는 좌석 예약 현황을 표시합니다.

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("좌석 예약 현황")
root.geometry("480x240")

table = ttk.Treeview(root, columns=("seat", "status"), show="headings")
table.heading("seat", text="좌석")
table.heading("status", text="상태")
table.column("seat", width=120, anchor="center")
table.column("status", width=180, anchor="center")
table.pack(fill="both", expand=True, padx=12, pady=12)

table.insert("", "end", values=("A01", "예약 가능"))
table.insert("", "end", values=("A02", "예약 완료"))
table.insert("", "end", values=("B01", "예약 가능"))

root.mainloop()
```

| 좌석 | 상태 |
|:---:|:---:|
| A01 | 예약 가능 |
| A02 | 예약 완료 |
| B01 | 예약 가능 |

`columns`는 열의 식별자를 정하며, `heading()`은 화면에 표시할 제목을 설정합니다. `insert()`는 한 행을 추가합니다.

## 3. 조회 조건에 따라 화면 갱신하기

아래 예제는 예약 가능한 좌석만 표시하거나 전체 목록을 표시합니다. 데이터를 다시 만들지 않고 기존 목록을 이용합니다.

```python
import tkinter as tk
from tkinter import ttk

seats = [
    ("A01", "예약 가능"),
    ("A02", "예약 완료"),
    ("B01", "예약 가능")
]

def refresh():
    for row in table.get_children():
        table.delete(row)

    for seat in seats:
        if not available_only.get() or seat[1] == "예약 가능":
            table.insert("", "end", values=seat)

root = tk.Tk()
root.title("좌석 조회")
root.geometry("480x270")

available_only = tk.BooleanVar(value=False)
ttk.Checkbutton(
    root, text="예약 가능 좌석만 표시",
    variable=available_only, command=refresh
).pack(pady=10)

table = ttk.Treeview(root, columns=("seat", "status"), show="headings")
table.heading("seat", text="좌석")
table.heading("status", text="상태")
table.pack(fill="both", expand=True, padx=12, pady=12)

refresh()
root.mainloop()
```

체크 상자를 선택하면 2건, 해제하면 3건이 표시됩니다. `get_children()`과 `delete()`는 표의 기존 행을 지우기 위한 메서드입니다. 실제 좌석 데이터인 `seats`는 변경하지 않습니다.

## 4. 화면 구성과 사용 편의성

프로그램의 기능이 동작하더라도 사용자가 현재 어떤 폴더를 보고 있는지, 어떤 조건을 적용했는지 알 수 없다면 불편합니다.

<table align="center">
<thead><tr><th>영역</th><th>표시할 정보 또는 동작</th></tr></thead>
<tbody>
<tr><td>상단</td><td>폴더 선택, 현재 경로, 최대 수집 수, 새로고침</td></tr>
<tr><td>검색 영역</td><td>검색어 입력, 확장자 선택, 조건 초기화</td></tr>
<tr><td>목록 영역</td><td>파일 이름, 확장자, 상대 경로 및 스크롤</td></tr>
<tr><td>상태 영역</td><td>수집 건수, 조회 건수, 탐색 결과 및 오류 안내</td></tr>
</tbody>
</table>

다음 사항을 고려하여 배치하세요.

- 검색어를 변경해도 목록의 열이나 화면 위치가 불필요하게 움직이지 않도록 합니다.
- 이름이 같은 파일은 상대 경로를 함께 표시하여 구별합니다.
- 검색 결과가 없을 때에는 빈 목록과 함께 안내 문구를 표시합니다.
- 폴더를 선택하지 않았다면 조회 또는 새로고침을 수행하지 않고 이유를 안내합니다.
- 탐색 범위와 최대 수집 파일 수를 제한합니다. 큰 폴더의 탐색은 시간이 오래 걸릴 수 있으므로 이번 실습은 작은 폴더를 사용합니다.

## LAB 10.3. 파일 조회 화면 구성하기

LAB 10.1과 LAB 10.2에서 작성한 기능을 Tkinter 화면과 연결하세요. 레이아웃과 함수 구성은 자유입니다.

1. 폴더 선택 창에서 폴더를 선택하고 현재 경로를 표시합니다.
2. 선택한 폴더에서 파일 정보를 수집한 뒤 표에 표시합니다.
3. 검색어와 확장자 조건을 변경하면 조회 결과를 갱신합니다.
4. 초기화 기능으로 검색 조건을 해제합니다.
5. 새로고침하면 같은 폴더를 다시 조사합니다. 적용된 조회 조건은 유지하세요.
6. 선택 취소, 잘못된 수집 상한, 빈 폴더, 존재하지 않는 폴더를 처리합니다.

### 실행 점검

| 상황 | 확인할 결과 |
|:---|:---|
| 실습 폴더 선택 | 파일 6건 표시 |
| 안내 검색 | 이름이 같은 두 파일 표시, 경로로 구별 |
| .pdf 필터 | PDF 파일 한 건 표시 |
| 조건 초기화 | 수집한 전체 6건 표시 |
| 새로고침 | 파일 시스템의 변경 사항을 다시 반영 |
| 다른 폴더 선택 취소 | 현재 경로 및 목록 유지 |
| 빈 폴더 선택 | 0건 안내 |
| 최대 3개로 수집 | 3건 이하 및 상한 안내 |

이번 차시에는 파일을 조회하는 기능까지만 진행합니다. 파일의 메모 및 분류 정보를 변경하고 저장하는 기능은 다음 차시에서 다룹니다.

## 확인 문제

### 문제 1.

폴더 선택 창을 열었다가 취소했을 때 기존 파일 목록을 삭제해야 할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 삭제하지 않습니다.

**해설:** 선택을 취소한 것은 새로운 폴더로 변경하겠다는 요청이 아닙니다. 기존 경로와 목록을 유지해야 합니다.

</details>

### 문제 2.

검색 결과를 표에 추가하기 전에 기존 표의 행들을 지우는 이유는 무엇일까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 이전 조건으로 조회한 결과가 중복되거나 남아 있지 않도록 하기 위해서입니다.

**해설:** 표의 행만 제거한 뒤 현재 조건에 맞는 결과를 다시 표시합니다. 수집한 원본 파일 정보까지 지우는 것은 아닙니다.

</details>

### 문제 3.

검색 조건을 초기화하는 것과 파일 목록을 새로고침하는 것은 어떤 차이가 있을까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 초기화는 검색 조건을 해제하고, 새로고침은 실제 폴더를 다시 조사합니다.

**해설:** 초기화는 이미 수집한 데이터를 다시 조회하는 기능입니다. 새로고침은 파일 추가나 제거 등 파일 시스템의 변경 사항을 반영할 수 있습니다.

</details>

---

<p align="center"><a href="./Data_Processing.md">← 이전</a> &nbsp;·&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
