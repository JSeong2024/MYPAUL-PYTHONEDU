# GUI와 파일 조회 기능 연결하기

<p align="center"><a href="./README.md">← Week 10</a> &nbsp;│&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내 →</a></p>

[PySide6 기초](./PySide6_Guide.md)에서 학습한 위젯과 이벤트를 활용하여 파일 탐색과 데이터 처리 기능을 화면에 연결합니다. 기존에 작성한 파일 탐색 및 검색 함수는 그대로 활용할 수 있습니다.

## 1. 폴더 선택하기

`QFileDialog.getExistingDirectory()`는 폴더 선택 창을 열고 선택한 폴더의 경로를 문자열로 반환합니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QLabel, QPushButton,
    QVBoxLayout, QFileDialog
)

def choose_folder():
    folder = QFileDialog.getExistingDirectory(window, "폴더 선택")

    if folder:
        label.setText(folder)

app = QApplication([])
window = QWidget()
window.setWindowTitle("폴더 선택")
window.resize(480, 150)

button = QPushButton("폴더 선택")
label = QLabel("선택한 폴더가 없습니다.")
label.setWordWrap(True)

layout = QVBoxLayout(window)
layout.addWidget(button)
layout.addWidget(label)

button.clicked.connect(choose_folder)

window.show()
app.exec()
```

`window`를 첫 번째 인수로 전달하여 폴더 선택 창이 기본 창에 연결되도록 합니다. 선택을 취소하면 빈 문자열이 반환됩니다. 이전에 선택한 폴더가 있다면 취소하더라도 기존 경로와 목록을 유지해야 합니다.

## 2. 여러 정보를 표에 표시하기

`QTableWidget`을 사용하면 여러 열로 구성된 표를 표시할 수 있습니다. 각 칸에는 `QTableWidgetItem`을 넣습니다. 아래 예제는 좌석 예약 현황을 표시합니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QVBoxLayout,
    QTableWidget, QTableWidgetItem, QAbstractItemView
)

seats = [
    ("A01", "예약 가능"),
    ("A02", "예약 완료"),
    ("B01", "예약 가능")
]

app = QApplication([])
window = QWidget()
window.setWindowTitle("좌석 예약 현황")
window.resize(480, 240)

table = QTableWidget()
table.setColumnCount(2)
table.setHorizontalHeaderLabels(["좌석", "상태"])
table.setRowCount(len(seats))
table.setEditTriggers(QAbstractItemView.EditTrigger.NoEditTriggers)
table.horizontalHeader().setStretchLastSection(True)

for i, seat in enumerate(seats):
    table.setItem(i, 0, QTableWidgetItem(seat[0]))
    table.setItem(i, 1, QTableWidgetItem(seat[1]))

layout = QVBoxLayout(window)
layout.addWidget(table)

window.show()
app.exec()
```

| 좌석 | 상태 |
|:---:|:---:|
| A01 | 예약 가능 |
| A02 | 예약 완료 |
| B01 | 예약 가능 |

| 메서드 | 역할 |
|:---|:---|
| `setColumnCount()` | 열 개수 설정 |
| `setHorizontalHeaderLabels()` | 각 열의 제목 설정 |
| `setRowCount()` | 행 개수 설정 |
| `setItem(row, column, item)` | 지정한 행과 열에 항목 표시 |

행과 열의 번호는 0부터 시작합니다. 표를 읽기 전용으로 설정하면 셀의 표시값만 변경되어 원본 데이터와 달라지는 상황을 방지할 수 있습니다. 메모와 분류 정보의 수정 기능은 다음 차시에서 다룹니다.

## 3. 조회 조건에 따라 화면 갱신하기

아래 예제는 예약 가능한 좌석만 표시하거나 전체 목록을 표시합니다. 데이터를 다시 수집하지 않고 기존 목록을 이용합니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QVBoxLayout, QCheckBox, QLabel,
    QTableWidget, QTableWidgetItem, QAbstractItemView
)

seats = [
    ("A01", "예약 가능"),
    ("A02", "예약 완료"),
    ("B01", "예약 가능")
]

def refresh():
    result = []

    for seat in seats:
        if not available_only.isChecked() or seat[1] == "예약 가능":
            result.append(seat)

    table.setRowCount(0)
    table.setRowCount(len(result))

    for i, seat in enumerate(result):
        table.setItem(i, 0, QTableWidgetItem(seat[0]))
        table.setItem(i, 1, QTableWidgetItem(seat[1]))

    label.setText(f"전체 {len(seats)}건 / 조회 {len(result)}건")

app = QApplication([])
window = QWidget()
window.setWindowTitle("좌석 조회")
window.resize(480, 270)

available_only = QCheckBox("예약 가능 좌석만 표시")
table = QTableWidget(0, 2)
table.setHorizontalHeaderLabels(["좌석", "상태"])
table.setEditTriggers(QAbstractItemView.EditTrigger.NoEditTriggers)
table.horizontalHeader().setStretchLastSection(True)
label = QLabel()

layout = QVBoxLayout(window)
layout.addWidget(available_only)
layout.addWidget(table)
layout.addWidget(label)

available_only.toggled.connect(refresh)
refresh()

window.show()
app.exec()
```

체크 상자를 선택하면 2건, 해제하면 3건이 표시됩니다. `setRowCount(0)`은 표의 기존 행을 제거합니다. 실제 데이터인 `seats`는 변경하지 않습니다.

### 3.1 검색어와 확장자 조건 받기

파일 이름이나 메모를 검색할 때에는 `QLineEdit`, 확장자를 선택할 때에는 `QComboBox`를 사용할 수 있습니다. 콤보 상자의 화면에 표시할 이름과 실제 조건값은 서로 다르게 지정할 수 있습니다.

아래 코드는 별도의 실행 예제가 아니라, `QApplication`이 생성된 GUI 코드에 추가할 수 있는 위젯 구성 예시입니다.

```python
from PySide6.QtWidgets import QLineEdit, QComboBox

keyword = QLineEdit()
keyword.setPlaceholderText("파일 이름 또는 메모")

extension = QComboBox()
extension.addItem("전체", None)
extension.addItem("확장자 없음", "")
extension.addItem("PDF", ".pdf")
extension.addItem("TXT", ".txt")
```

`keyword.text()`는 입력한 문자열, `extension.currentData()`는 선택한 항목의 조건값을 반환합니다. `None`은 확장자를 제한하지 않는 상태이며, 빈 문자열은 확장자가 없는 파일만 조회하는 조건입니다. 두 조건을 구별해야 합니다.

파일 탐색 결과에 따라 확장자 선택 항목을 구성할 수 있습니다. 새로고침 시 항목을 다시 구성할 경우 기존 선택값이 유지되도록 하고, 기존 조건에 해당하는 파일이 없어졌더라도 조건을 임의로 전체로 변경하지 않도록 합니다.

검색어 변경에는 `textChanged`, 확장자 변경에는 `currentIndexChanged`를 연결할 수 있습니다. 조건을 초기화할 때는 검색어를 지우고 콤보 상자를 전체 항목으로 되돌립니다.

### 3.2 수집 상한과 오류 안내

수집 상한을 입력하는 위젯은 자유롭게 선택하세요. `QLineEdit`를 사용하면 입력값이 양의 정수인지 확인한 뒤 수집해야 합니다. `QSpinBox`를 사용하면 `setMinimum(1)`로 1 이상의 값만 선택하도록 제한할 수 있으며, `value()`로 현재 정수를 얻습니다. 필요한 최대값은 `setMaximum()`으로 설정하세요.

오류가 발생하면 상태 영역에 안내하거나 메시지 창을 사용할 수 있습니다.

```python
from PySide6.QtWidgets import QMessageBox

# 기본 창 window가 만들어진 상태에서 호출
QMessageBox.warning(window, "탐색 오류", "폴더를 읽을 수 없습니다.")
```

## 4. 화면 구성과 사용 편의성

프로그램의 기능이 동작하더라도 사용자가 현재 어떤 폴더를 보고 있는지, 어떤 조건을 적용했는지 알 수 없다면 불편합니다.

<table align="center">
<thead><tr><th>영역</th><th>표시할 정보 또는 동작</th><th>활용할 수 있는 위젯</th></tr></thead>
<tbody>
<tr><td>상단</td><td>폴더 선택, 현재 경로, 최대 수집 수, 새로고침</td><td>QPushButton, QLabel, QSpinBox</td></tr>
<tr><td>검색 영역</td><td>검색어 입력, 확장자 선택, 조건 초기화</td><td>QLineEdit, QComboBox, QPushButton</td></tr>
<tr><td>목록 영역</td><td>파일 이름, 확장자, 상대 경로 및 스크롤</td><td>QTableWidget</td></tr>
<tr><td>상태 영역</td><td>수집 건수, 조회 건수, 탐색 결과 및 오류 안내</td><td>QLabel, QMessageBox</td></tr>
</tbody>
</table>

다음 사항을 고려하여 배치하세요.

- 검색어를 변경해도 목록의 열이나 화면 위치가 불필요하게 움직이지 않도록 합니다.
- 이름이 같은 파일은 상대 경로를 함께 표시하여 구별합니다.
- 검색 결과가 없을 때에는 빈 목록과 함께 안내 문구를 표시합니다.
- 폴더를 선택하지 않았다면 조회 또는 새로고침을 수행하지 않고 이유를 안내합니다.
- 탐색 범위와 최대 수집 파일 수를 제한합니다. 큰 폴더의 탐색은 시간이 오래 걸릴 수 있으므로 이번 실습은 작은 폴더를 사용합니다.

## LAB 10.3. 파일 조회 화면 구성하기

LAB 10.1과 LAB 10.2에서 작성한 기능을 PySide6 화면과 연결하세요. 레이아웃과 함수 구성은 자유입니다. 파일 탐색과 조회 조건 처리를 화면 코드와 분리하여 구성하는 것이 좋습니다.

1. 폴더 선택 창에서 폴더를 선택하고 현재 경로를 표시합니다.
2. 선택한 폴더에서 파일 정보를 수집한 뒤 표에 표시합니다.
3. 파일 이름·메모 검색어와 확장자 조건을 변경하면 조회 결과를 갱신합니다.
4. 초기화 기능으로 검색 조건을 해제합니다.
5. 새로고침하면 같은 폴더를 다시 조사합니다. 적용된 조회 조건은 유지하세요.
6. 선택 취소, 잘못된 수집 상한, 빈 폴더, 존재하지 않는 폴더 및 접근 실패를 처리합니다.

### 실행 점검

| 상황 | 확인할 결과 |
|:---|:---|
| 실습 폴더 선택 | 파일 6건 표시 |
| 안내 검색 | 이름이 같은 두 파일 표시, 경로로 구별 |
| 발표 검색 + .txt 필터 | 국어/안내.txt 한 건 표시 |
| .pdf 필터 (검색어 없음) | PDF 파일 한 건 표시 |
| 확장자 없음 (검색어 없음) | README 한 건 표시 |
| 없는단어 검색 (확장자 전체) | 0건 및 안내 표시 |
| 조건 초기화 | 수집한 전체 6건 표시 |
| 새로고침 | 파일 시스템의 변경 사항을 다시 반영 |
| 다른 폴더 선택 취소 | 현재 경로 및 목록 유지 |
| 빈 폴더 선택 | 0건 안내 |
| 최대 3개로 수집 | 3건 이하 및 상한 안내 |
| 수집 상한 0 또는 정수가 아닌 값 | 잘못된 입력 안내 또는 위젯에서 입력 제한 |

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

조회 결과를 표에 다시 표시하기 전에 `setRowCount(0)`을 사용하는 이유는 무엇일까요?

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

### 문제 4.

확장자 선택 항목의 전체와 확장자 없음을 각각 `None`과 `""`로 구분하는 이유는 무엇일까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 전체 파일을 조회하는 조건과 확장자가 없는 파일만 조회하는 조건이 서로 다르기 때문입니다.

</details>

## Reference

- [Qt for Python — QFileDialog](https://doc.qt.io/qtforpython-6/PySide6/QtWidgets/QFileDialog.html)
- [Qt for Python — QTableWidget](https://doc.qt.io/qtforpython-6/PySide6/QtWidgets/QTableWidget.html)
- [Qt for Python — QComboBox](https://doc.qt.io/qtforpython-6/PySide6/QtWidgets/QComboBox.html)

---

<p align="center"><a href="./PySide6_Guide.md">← 이전</a> &nbsp;·&nbsp; <a href="./README.md">Week 10</a> &nbsp;·&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
