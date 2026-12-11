# PySide6 기초

<p align="center"><a href="./README.md">← Week 10</a></p>

---

Week 09에서는 Tkinter를 이용하여 창을 만들고 위젯을 배치했으며, 버튼을 누르면 지정한 함수가 실행되도록 구성했습니다. PySide6에서도 이러한 방식으로 프로그램을 작성할 수 있습니다. 다만 위젯의 이름과 배치 방법, 이벤트를 연결하는 문법이 달라집니다.

PySide6는 Qt를 Python에서 사용할 수 있도록 제공하는 공식 라이브러리입니다. 이번 과정에서는 Qt Widgets를 사용하며, 별도의 클래스 정의 없이 함수와 위젯을 중심으로 화면을 구성합니다.

## 1. 기본 창 만들기

[실습 준비](./README.md#실습-준비)를 마친 뒤 다음 코드를 작성하고 실행하세요.

```python
from PySide6.QtWidgets import QApplication, QWidget

app = QApplication([])
window = QWidget()
window.setWindowTitle("첫 번째 프로그램")
window.resize(480, 240)

window.show()
app.exec()
```

| 코드 | 역할 |
|:---|:---|
| `QApplication([])` | GUI 프로그램을 실행할 환경 생성 |
| `QWidget()` | 기본 창 생성 |
| `setWindowTitle()` | 창 제목 설정 |
| `resize()` | 창의 초기 크기 설정 |
| `show()` | 창 표시 |
| `app.exec()` | 이벤트를 기다리고 처리하는 반복 실행 시작 |

`QApplication`은 위젯을 만들기 전에 한 번만 생성합니다. `app.exec()`가 실행된 이후에는 사용자가 창을 닫을 때까지 버튼 클릭, 입력, 창 크기 변경 등의 이벤트를 처리합니다.

## 2. 위젯과 레이아웃

창 안에 표시되는 버튼, 입력 상자, 안내 문구 등을 위젯이라고 합니다. 레이아웃은 위젯을 일정한 방식으로 배치하고 창 크기가 달라졌을 때 위치와 크기를 조정합니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QLabel, QLineEdit,
    QPushButton, QVBoxLayout, QHBoxLayout
)

app = QApplication([])
window = QWidget()
window.setWindowTitle("자료 검색")
window.resize(480, 150)

label = QLabel("검색할 단어를 입력하세요.")
entry = QLineEdit()
entry.setPlaceholderText("검색어")
button = QPushButton("검색")

row = QHBoxLayout()
row.addWidget(entry)
row.addWidget(button)

layout = QVBoxLayout(window)
layout.addWidget(label)
layout.addLayout(row)

window.show()
app.exec()
```

위 예제에서 안내 문구는 위쪽에 배치되고, 입력 상자와 버튼은 아래쪽에서 가로로 배치됩니다. 아직 검색 버튼의 동작은 연결하지 않았습니다.

| 레이아웃 | 역할 |
|:---|:---|
| `QVBoxLayout` | 위에서 아래로 배치 |
| `QHBoxLayout` | 왼쪽에서 오른쪽으로 배치 |
| `QGridLayout` | 행과 열을 기준으로 배치 |
| `addWidget()` | 레이아웃에 위젯 추가 |
| `addLayout()` | 레이아웃 안에 다른 레이아웃 추가 |

## 3. 이벤트와 함수 연결하기

PySide6에서는 위젯에서 발생한 이벤트를 시그널(signal)로 알립니다. 시그널에 연결하여 실행할 함수는 슬롯(slot)의 역할을 합니다. 일반적인 Python 함수도 연결할 수 있습니다.

앞의 예제에서 `window.show()` 위에 다음 코드를 추가하세요.

```python
def search():
    word = entry.text().strip()

    if word:
        label.setText(f"검색어: {word}")
    else:
        label.setText("검색어를 입력하세요.")

button.clicked.connect(search)
entry.returnPressed.connect(search)
```

검색 버튼을 누르거나 입력 상자에서 Enter 키를 누르면 `search()` 함수가 실행됩니다. `connect()`에는 함수 호출 결과가 아니라 함수 자체를 전달해야 하므로 `search()`가 아닌 `search`를 사용합니다.

`text()`는 현재 입력한 문자열을 반환하고, `setText()`는 위젯에 표시할 문자열을 변경합니다.

### 3.1 입력값이 변경될 때 실행하기

검색 버튼을 누르는 대신 입력할 때마다 검색어를 확인할 수도 있습니다. 앞의 코드에 다음 한 줄을 추가하여 동작을 비교해 보세요.

```python
entry.textChanged.connect(search)
```

시그널에 따라 전달되는 값이 다릅니다. 위 예제처럼 함수에 필요한 값이 없다면 별도의 매개변수를 작성하지 않아도 됩니다. 검색어가 바뀔 때마다 실제 폴더를 다시 탐색할 필요는 없습니다. 이미 수집한 데이터를 대상으로 조회 조건만 변경하면 됩니다.

## 4. 주요 위젯과 메서드

| 역할 | Tkinter | PySide6 | 주요 메서드 또는 시그널 |
|:---|:---|:---|:---|
| 기본 창 | `Tk` | `QWidget` | `show()` |
| 안내 문구 | `Label` | `QLabel` | `setText()` |
| 버튼 | `Button` | `QPushButton` | `clicked` |
| 한 줄 입력 | `Entry` | `QLineEdit` | `text()`, `setText()`, `clear()`, `textChanged` |
| 항목 선택 | `Combobox` | `QComboBox` | `addItem()`, `currentText()`, `currentIndexChanged` |
| 체크 상자 | `Checkbutton` | `QCheckBox` | `isChecked()`, `toggled` |
| 표 | `Treeview` | `QTableWidget` | `setRowCount()`, `setItem()` |
| 여러 줄 입력 | `Text` | `QPlainTextEdit` | `toPlainText()`, `setPlainText()` |
| 폴더 선택 | `filedialog` | `QFileDialog` | `getExistingDirectory()` |
| 메시지 창 | `messagebox` | `QMessageBox` | `information()`, `warning()` |

위젯을 모두 외울 필요는 없습니다. 필요한 기능을 먼저 정한 뒤 해당 위젯에서 값을 가져오는 방법, 값을 변경하는 방법, 이벤트를 연결하는 방법을 찾아 사용하세요.

## 직접 해보기

3절의 자료 검색 예제에 초기화 버튼을 추가하세요. 초기화 버튼을 누르면 검색어가 지워지고 안내 문구가 처음 상태로 돌아오도록 구성합니다. 검색어가 비어 있을 때의 동작도 확인하세요.

## 확인 문제

### 문제 1.

다음 중 버튼을 누를 때 `run()` 함수가 실행되도록 연결하는 코드는 무엇일까요?

```python
# A
button.clicked.connect(run)

# B
button.clicked.connect(run())
```

<details>
<summary>정답 및 해설</summary>

**정답:** A

**해설:** `run`은 함수 자체를 전달합니다. `run()`은 그 자리에서 함수를 호출하므로 반환값이 전달됩니다.

</details>

### 문제 2.

버튼과 입력 상자를 가로로 나란히 배치하려면 어떤 레이아웃을 사용하면 될까요?

<details>
<summary>정답 및 해설</summary>

**정답:** `QHBoxLayout`

</details>

## Reference

- [Qt for Python — Getting Started](https://doc.qt.io/qtforpython-6/gettingstarted.html)
- [Qt for Python — Signals and Slots](https://doc.qt.io/qtforpython-6/tutorials/basictutorial/signals_and_slots.html)
- [Qt for Python — Qt Widgets](https://doc.qt.io/qtforpython-6/PySide6/QtWidgets/index.html)

---

<p align="center"><a href="./Data_Processing.md">← 이전</a> &nbsp;·&nbsp; <a href="./GUI_Integration.md">다음 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
