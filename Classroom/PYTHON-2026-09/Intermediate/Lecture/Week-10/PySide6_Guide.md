# PySide6 Guide

<p align="center"><a href="./README.md">← Week 10</a> &nbsp;│&nbsp; <a href="./GUI_Integration.md">GUI Integration →</a></p>

PySide6는 Python에서 Qt를 사용할 수 있도록 제공하는 라이브러리입니다. 이 자료에서는 Qt Widgets를 이용하여 프로그램의 화면을 구성하고, 화면과 데이터 처리 함수를 연결하는 방법을 다룹니다.

File Manager를 제작하면서 필요한 항목을 찾아 참고하세요. 처음 사용하는 경우에는 기본 창과 위젯, 레이아웃을 먼저 살펴보는 것이 좋습니다. 파일 탐색과 검색, 필터링 등은 [File System](./File_System.md)과 [Data Processing](./Data_Processing.md)을 참고합니다.

## 목차

<table align="center">
  <thead>
    <tr><th align="center">작업</th><th align="center">참고할 내용</th></tr>
  </thead>
  <tbody>
    <tr><td align="left">창 만들기</td><td align="left"><a href="#1-기본-창-만들기">설치 및 기본 창</a></td></tr>
    <tr><td align="left">화면에 요소 추가하기</td><td align="left"><a href="#21-주요-위젯">위젯 종류</a> · <a href="#22-값-가져오기와-변경하기">입력값 가져오기</a></td></tr>
    <tr><td align="left">원하는 위치에 배치하기</td><td align="left"><a href="#31-좌표를-이용한-배치">좌표</a> · <a href="#32-세로-배치">세로</a> · <a href="#33-가로-배치">가로</a> · <a href="#34-격자-배치">격자</a> · <a href="#35-여러-셀에-걸쳐-배치하기">병합</a> · <a href="#36-레이아웃-중첩">중첩</a></td></tr>
    <tr><td align="left">위치와 크기 조절하기</td><td align="left"><a href="#41-세로-방향-정렬">상단·중앙·하단</a> · <a href="#42-가로-방향-정렬">좌측·우측</a> · <a href="#43-공간-배분-비율">비율</a> · <a href="#44-위젯의-크기">크기</a> · <a href="#45-여백과-간격">여백</a></td></tr>
    <tr><td align="left">입력 또는 버튼 제어하기</td><td align="left"><a href="#5-위젯의-상태-변경">활성화·읽기 전용</a> · <a href="#6-이벤트와-함수-연결">이벤트 연결</a></td></tr>
    <tr><td align="left">목록 표시하기</td><td align="left"><a href="#71-표의-행과-열">표 구성</a> · <a href="#72-조회-결과로-표-갱신하기">표 갱신</a></td></tr>
    <tr><td align="left">폴더 선택과 오류 안내</td><td align="left"><a href="#8-대화상자">대화상자</a></td></tr>
    <tr><td align="left">디자인 변경하기</td><td align="left"><a href="#9-qss-스타일링">QSS 스타일</a></td></tr>
    <tr><td align="left">코드가 동작하지 않을 때</td><td align="left"><a href="#10-자주-발생하는-문제">문제 해결</a> · <a href="#reference">공식 문서</a></td></tr>
  </tbody>
</table>

> 그림은 위젯과 레이아웃의 동작을 설명하기 위한 모식도입니다. 점선, 색상 및 주석은 실제 실행 화면에 자동으로 표시되지 않으며, 운영체제와 Qt 스타일에 따라 위젯의 모양이 달라질 수 있습니다. 그림에 포함된 코드보다 본문의 예제 코드를 기준으로 사용하세요.

## 1. 기본 창 만들기

[실습 준비](./README.md#실습-준비)에 따라 PySide6를 설치합니다. 설치 여부는 다음 명령으로 확인할 수 있습니다. 가상 환경을 사용한다면 해당 환경의 Python으로 실행합니다.

```bash
python -m pip show PySide6
```

다음 코드는 제목이 있는 빈 창을 표시합니다.

```python
from PySide6.QtWidgets import QApplication, QWidget

app = QApplication([])
window = QWidget()
window.setWindowTitle("자료 검색")
window.resize(480, 240)

window.show()
app.exec()
```

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-01.png" width="75%" alt="기본 창의 구조" />
  </picture>
  <br>
  <sub>그림 10-1. 기본 창의 구조</sub>
</p>

`QApplication`은 GUI 프로그램의 실행 환경입니다. 위젯을 생성하기 전에 한 번만 생성합니다. `QWidget`은 기본 창 또는 다른 위젯을 담는 영역으로 사용할 수 있습니다. 그림의 입력 상자와 버튼은 이후 예제에서 추가합니다.

<table align="center">
  <thead>
    <tr><th align="center">코드</th><th align="center">역할</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>setWindowTitle()</code></td><td align="left">제목 표시줄의 제목 지정</td></tr>
    <tr><td align="left"><code>resize(w, h)</code></td><td align="left">창 또는 위젯의 크기 지정</td></tr>
    <tr><td align="left"><code>show()</code></td><td align="left">창 표시</td></tr>
    <tr><td align="left"><code>app.exec()</code></td><td align="left">이벤트를 처리하는 반복 실행 시작</td></tr>
  </tbody>
</table>

이후에 나오는 코드는 기본 창 예제 또는 해당 절에서 안내하는 예제의 `window.show()` 앞에 작성합니다. `app = QApplication([])`부터 `app.exec()`까지 포함된 코드는 별도 파일에서 실행합니다. 일부 코드는 이미 만들어 둔 위젯의 배치나 상태만 변경하는 예시이므로, 해당 위젯을 먼저 생성합니다. 필요한 위젯이나 레이아웃은 `PySide6.QtWidgets`에서 가져옵니다.

[목차로 이동](#pyside6-guide)

## 2. 위젯 추가하기

### 2.1 주요 위젯

창 안에 표시되는 안내 문구, 입력 상자, 버튼 등을 위젯(widget)이라고 합니다. 위젯을 생성하는 것과 창에 배치하는 것은 서로 다른 작업입니다. 생성한 위젯을 레이아웃에 추가하거나 부모 위젯과 좌표를 지정하여 화면에 배치합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-02.png" width="85%" alt="주요 위젯의 종류" />
  </picture>
  <br>
  <sub>그림 10-2. 주요 위젯의 종류</sub>
</p>

<table align="center">
  <thead>
    <tr><th align="center">위젯</th><th align="center">용도</th><th align="center">예시</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>QLabel</code></td><td align="left">문구나 정보 표시</td><td align="left"><code>QLabel("이름")</code></td></tr>
    <tr><td align="left"><code>QLineEdit</code></td><td align="left">한 줄 입력</td><td align="left"><code>QLineEdit()</code></td></tr>
    <tr><td align="left"><code>QPushButton</code></td><td align="left">버튼</td><td align="left"><code>QPushButton("검색")</code></td></tr>
    <tr><td align="left"><code>QComboBox</code></td><td align="left">목록에서 하나 선택</td><td align="left"><code>QComboBox()</code></td></tr>
    <tr><td align="left"><code>QCheckBox</code></td><td align="left">옵션 선택·해제</td><td align="left"><code>QCheckBox("옵션 사용")</code></td></tr>
    <tr><td align="left"><code>QSpinBox</code></td><td align="left">정수 입력 및 증감</td><td align="left"><code>QSpinBox()</code></td></tr>
    <tr><td align="left"><code>QTableWidget</code></td><td align="left">표 형태의 데이터 표시</td><td align="left"><code>QTableWidget(2, 2)</code></td></tr>
    <tr><td align="left"><code>QPlainTextEdit</code></td><td align="left">여러 줄 입력</td><td align="left"><code>QPlainTextEdit()</code></td></tr>
    <tr><td align="left"><code>QListWidget</code></td><td align="left">목록 표시</td><td align="left"><code>QListWidget()</code></td></tr>
  </tbody>
</table>

다음 예제에서는 그림의 주요 위젯을 세 열에 나누어 배치하고, 표는 세 열 전체에 걸쳐 표시합니다. `QGridLayout`의 자세한 사용법은 3절에서 다룹니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QGridLayout, QLabel, QLineEdit,
    QPushButton, QComboBox, QCheckBox, QSpinBox,
    QTableWidget, QTableWidgetItem
)

app = QApplication([])
window = QWidget()
window.setWindowTitle("주요 위젯")
window.resize(480, 400)

label = QLabel("여기에 텍스트를 표시합니다.")
entry = QLineEdit()
entry.setPlaceholderText("텍스트 입력")
button = QPushButton("클릭하기")
combo = QComboBox()
combo.addItems(["항목 1", "항목 2"])
check = QCheckBox("옵션 사용")
check.setChecked(True)
spin = QSpinBox()
spin.setRange(1, 100)
spin.setValue(1)

table = QTableWidget(2, 2)
table.setHorizontalHeaderLabels(["이름", "점수"])
for i, row in enumerate([["김학생", 90], ["이학생", 85]]):
    for j, value in enumerate(row):
        table.setItem(i, j, QTableWidgetItem(str(value)))

layout = QGridLayout(window)
layout.addWidget(label, 0, 0)
layout.addWidget(entry, 0, 1)
layout.addWidget(button, 0, 2)
layout.addWidget(combo, 1, 0)
layout.addWidget(check, 1, 1)
layout.addWidget(spin, 1, 2)
layout.addWidget(table, 2, 0, 1, 3)

window.show()
app.exec()
```

### 2.2 값 가져오기와 변경하기

입력한 값은 위젯마다 정해진 메서드로 가져옵니다. `setPlaceholderText()`는 입력값이 비어 있을 때 표시할 안내 문구를 지정하는 메서드입니다. 실제로 입력된 값은 `text()`로 가져옵니다.

<table align="center">
  <thead>
    <tr><th align="center">위젯</th><th align="center">값 가져오기</th><th align="center">값 변경하기</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>QLabel</code></td><td align="left"><code>text()</code></td><td align="left"><code>setText("문구")</code></td></tr>
    <tr><td align="left"><code>QLineEdit</code></td><td align="left"><code>text()</code></td><td align="left"><code>setText("문자열")</code>, <code>clear()</code></td></tr>
    <tr><td align="left"><code>QComboBox</code></td><td align="left"><code>currentText()</code>, <code>currentData()</code></td><td align="left"><code>setCurrentIndex(0)</code></td></tr>
    <tr><td align="left"><code>QCheckBox</code></td><td align="left"><code>isChecked()</code></td><td align="left"><code>setChecked(True)</code></td></tr>
    <tr><td align="left"><code>QSpinBox</code></td><td align="left"><code>value()</code></td><td align="left"><code>setValue(10)</code></td></tr>
    <tr><td align="left"><code>QPlainTextEdit</code></td><td align="left"><code>toPlainText()</code></td><td align="left"><code>setPlainText("내용")</code>, <code>clear()</code></td></tr>
  </tbody>
</table>

`QLineEdit`의 반환값은 문자열입니다. 수량이나 개수처럼 정수 입력이 필요할 때는 `QSpinBox`를 사용하거나 문자열을 검사한 뒤 `int()`로 변환합니다. 콤보 상자에는 표시 문구와 실제 조건값을 구분하여 저장할 수도 있습니다.

```python
combo.clear()
combo.addItem("전체", None)
combo.addItem("확장자 없음", "")
combo.addItem("PDF", ".pdf")

ext = combo.currentData()
```

위 예제에서 `None`은 전체 파일, 빈 문자열은 확장자가 없는 파일만 조회하는 조건으로 사용할 수 있습니다.

[목차로 이동](#pyside6-guide)

## 3. 원하는 위치에 배치하기

### 3.1 좌표를 이용한 배치

위젯의 부모(parent)를 지정하면 부모 위젯을 기준으로 위치를 설정할 수 있습니다. 기본 창 내부의 왼쪽 위가 원점 `(0, 0)`이며, 오른쪽으로 갈수록 x가, 아래쪽으로 갈수록 y가 증가합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-03.png" width="70%" alt="부모 위젯 내부의 좌표 체계" />
  </picture>
  <br>
  <sub>그림 10-3. 부모 위젯 내부의 좌표 체계</sub>
</p>

```python
from PySide6.QtWidgets import QPushButton

button = QPushButton("버튼", window)
button.move(100, 50)
```

`QPushButton("버튼", window)`에서 `window`는 버튼의 부모 위젯입니다. `move(100, 50)`은 버튼의 왼쪽 위를 원점에서 오른쪽으로 100, 아래로 50만큼 이동시킵니다. Qt의 좌표와 크기는 보통 논리 픽셀 단위입니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-04.png" width="75%" alt="setGeometry()를 이용한 위치와 크기 지정" />
  </picture>
  <br>
  <sub>그림 10-4. setGeometry()를 이용한 위치와 크기 지정</sub>
</p>

```python
from PySide6.QtWidgets import QLineEdit

entry = QLineEdit(window)
entry.setPlaceholderText("검색어")
entry.setGeometry(20, 60, 300, 30)
```

<table align="center">
  <thead>
    <tr><th align="center">메서드</th><th align="center">역할</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>move(x, y)</code></td><td align="left">왼쪽 위의 위치 지정</td></tr>
    <tr><td align="left"><code>resize(w, h)</code></td><td align="left">너비와 높이 지정</td></tr>
    <tr><td align="left"><code>setGeometry(x, y, w, h)</code></td><td align="left">위치와 크기를 동시에 지정</td></tr>
  </tbody>
</table>

좌표를 직접 지정하면 원하는 위치에 정확히 놓을 수 있지만, 창 크기가 달라져도 위젯이 자동으로 재배치되지 않습니다. 창 크기에 맞춰 화면을 조정하려면 레이아웃을 사용합니다. 레이아웃이 관리하는 위젯에는 `move()`나 `setGeometry()`로 배치 위치를 따로 지정하지 않습니다.

### 3.2 세로 배치

`QVBoxLayout`은 위젯을 추가한 순서대로 위에서 아래로 배치합니다. `QVBoxLayout(window)`는 기본 창에 레이아웃을 설정하는 코드입니다. 창의 전체 레이아웃은 하나만 설정합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-05.png" width="65%" alt="QVBoxLayout을 이용한 세로 배치" />
  </picture>
  <br>
  <sub>그림 10-5. QVBoxLayout을 이용한 세로 배치</sub>
</p>

그림에서는 마지막에 저장 버튼과 초기화 버튼을 가로로 묶었습니다. 이때 가로 레이아웃은 위젯이 아니므로 그림 하단의 `addWidget(QHBoxLayout(...))` 대신 `addLayout(row)`를 사용해야 합니다. 다음 코드와 같이 작성합니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QLabel, QLineEdit,
    QPushButton, QVBoxLayout, QHBoxLayout
)

app = QApplication([])
window = QWidget()
window.setWindowTitle("사용자 정보")
window.resize(420, 200)

name = QLineEdit()
name.setPlaceholderText("이름")
email = QLineEdit()
email.setPlaceholderText("이메일")
save_btn = QPushButton("저장")
reset_btn = QPushButton("초기화")

row = QHBoxLayout()
row.addWidget(save_btn)
row.addWidget(reset_btn)

layout = QVBoxLayout(window)
layout.addWidget(QLabel("사용자 정보"))
layout.addWidget(name)
layout.addWidget(email)
layout.addLayout(row)

window.show()
app.exec()
```

버튼도 세로로 배치하려면 `layout.addLayout(row)` 대신 `layout.addWidget(save_btn)`과 `layout.addWidget(reset_btn)`을 사용하고, 별도의 `row`를 만들지 않습니다.

### 3.3 가로 배치

`QHBoxLayout`은 기본적으로 왼쪽에서 오른쪽으로 위젯을 배치합니다. 검색어 입력, 조건 선택, 검색 버튼처럼 함께 사용하는 기능을 한 줄에 배치할 때 적합합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-06.png" width="80%" alt="QHBoxLayout을 이용한 가로 배치" />
  </picture>
  <br>
  <sub>그림 10-6. QHBoxLayout을 이용한 가로 배치</sub>
</p>

```python
from PySide6.QtWidgets import (
    QHBoxLayout, QLineEdit, QComboBox, QPushButton
)

line_edit = QLineEdit()
line_edit.setPlaceholderText("검색어")
combo_box = QComboBox()
combo_box.addItems(["전체", "PDF", "TXT"])
search_btn = QPushButton("검색")
reset_btn = QPushButton("초기화")

layout = QHBoxLayout(window)
layout.addWidget(line_edit)
layout.addWidget(combo_box)
layout.addWidget(search_btn)
layout.addWidget(reset_btn)
```

여러 위젯을 추가한다고 해서 각 위젯의 너비가 항상 같아지는 것은 아닙니다. 위젯의 기본 크기, 크기 정책 및 공간 배분 비율에 따라 너비가 달라집니다.

### 3.4 격자 배치

`QGridLayout`은 행과 열의 번호를 지정하여 위젯을 배치합니다. 행과 열은 모두 0부터 시작합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-07.png" width="75%" alt="QGridLayout의 행과 열" />
  </picture>
  <br>
  <sub>그림 10-7. QGridLayout의 행과 열</sub>
</p>

```python
from PySide6.QtWidgets import QGridLayout, QLabel, QLineEdit, QPushButton

label = QLabel("사용자 정보 입력")
entry = QLineEdit()
button = QPushButton("확인")

layout = QGridLayout(window)
layout.addWidget(label, 0, 0, 1, 2)
layout.addWidget(entry, 1, 0)
layout.addWidget(button, 1, 1)
```

`addWidget(label, 0, 0, 1, 2)`는 0행 0열에서 시작하여 1개의 행과 2개의 열을 차지하도록 배치한다는 의미입니다. 뒤의 두 인수를 생략하면 한 칸을 차지합니다.

### 3.5 여러 셀에 걸쳐 배치하기

여러 행 또는 열에 걸쳐 하나의 위젯을 배치할 수 있습니다. `rowSpan`은 차지할 행의 개수, `columnSpan`은 차지할 열의 개수입니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-08.png" width="85%" alt="격자 레이아웃에서 행과 열 병합" />
  </picture>
  <br>
  <sub>그림 10-8. 격자 레이아웃에서 행과 열 병합</sub>
</p>

그림은 총 3개의 열을 사용합니다. 제목과 회원가입 버튼을 전체 너비에 걸쳐 배치하려면 그림의 `columnSpan=2`가 아니라 `columnSpan=3`으로 지정합니다. 확인 버튼은 1행 2열에서 시작하여 두 행을 차지합니다.

```python
from PySide6.QtWidgets import QGridLayout, QLabel, QLineEdit, QPushButton

id_edit = QLineEdit()
id_edit.setPlaceholderText("아이디를 입력하세요.")
pw_edit = QLineEdit()
pw_edit.setPlaceholderText("비밀번호를 입력하세요.")
pw_edit.setEchoMode(QLineEdit.EchoMode.Password)
ok_button = QPushButton("확인")
ok_button.setMinimumHeight(60)

layout = QGridLayout(window)
layout.addWidget(QLabel("회원 정보 입력"), 0, 0, 1, 3)
layout.addWidget(QLabel("아이디"), 1, 0)
layout.addWidget(id_edit, 1, 1)
layout.addWidget(QLabel("비밀번호"), 2, 0)
layout.addWidget(pw_edit, 2, 1)
layout.addWidget(ok_button, 1, 2, 2, 1)
layout.addWidget(QPushButton("회원가입"), 3, 0, 1, 3)
layout.setColumnStretch(1, 1)
```

### 3.6 레이아웃 중첩

레이아웃 안에 다른 레이아웃을 추가하면 가로와 세로 방향을 함께 사용할 수 있습니다. 위젯은 `addWidget()`, 레이아웃은 `addLayout()`으로 추가합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-09.png" width="75%" alt="세로 레이아웃과 가로 레이아웃의 조합" />
  </picture>
  <br>
  <sub>그림 10-9. 세로 레이아웃과 가로 레이아웃의 조합</sub>
</p>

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

전체 레이아웃에는 안내 문구와 가로 레이아웃이 순서대로 추가됩니다. 가로 레이아웃 안에는 입력 상자와 검색 버튼이 들어갑니다. 아래 그림처럼 가로 레이아웃을 여러 개 만들 수도 있습니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-10.png" width="85%" alt="여러 레이아웃을 조합한 파일 관리 화면의 구조" />
  </picture>
  <br>
  <sub>그림 10-10. 여러 레이아웃을 조합한 파일 관리 화면의 구조</sub>
</p>

다음은 화면을 구역별로 나누는 방법을 보여주는 예시입니다. 이미 생성한 위젯을 각 구역에 배치하는 코드이며, 파일 조회 기능을 구현하는 코드는 아닙니다.

```python
from PySide6.QtWidgets import QVBoxLayout, QHBoxLayout

folder_row = QHBoxLayout()
folder_row.addWidget(folder_label)
folder_row.addWidget(path_entry)
folder_row.addWidget(open_button)

filter_row = QHBoxLayout()
filter_row.addWidget(search_entry)
filter_row.addWidget(type_combo)
filter_row.addWidget(refresh_button)

status_row = QHBoxLayout()
status_row.addWidget(status_label)
status_row.addStretch()

layout = QVBoxLayout(window)
layout.addLayout(folder_row)
layout.addLayout(filter_row)
layout.addWidget(table, 1)
layout.addLayout(status_row)
```

각 변수는 해당 기능의 위젯을 미리 생성한 뒤 사용합니다. `addWidget(table, 1)`은 남는 세로 공간을 표가 활용하도록 설정합니다. 폴더 선택, 파일 검색, 표 갱신 등은 각 기능에 맞는 함수와 연결합니다. 프로젝트의 실제 화면 구성은 [GUI Integration](./GUI_Integration.md)을 참고하여 직접 설계합니다.

[목차로 이동](#pyside6-guide)

## 4. 화면 구성 조절하기

### 4.1 세로 방향 정렬

레이아웃에 위젯을 추가하는 순서는 배치 방향을 결정하지만, 첫 번째 위젯이 반드시 창의 상단에 붙는 것은 아닙니다. `addStretch()`를 사용하면 남는 공간을 특정 위치에 배정할 수 있습니다.

아래 세 가지 코드는 3.6절의 자료 검색 예제에서 `layout = QVBoxLayout(window)`부터 `layout.addLayout(row)`까지의 부분을 각각 교체하여 사용합니다. 세 가지 중 하나만 적용합니다.

#### 상단에 배치하기

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-11.png" width="70%" alt="위젯 아래에 여유 공간을 추가한 상단 배치" />
  </picture>
  <br>
  <sub>그림 10-11. 위젯 아래에 여유 공간을 추가한 상단 배치</sub>
</p>

```python
layout = QVBoxLayout(window)
layout.addWidget(label)
layout.addLayout(row)
layout.addStretch()
```

위젯 아래의 여유 공간이 늘어나므로 안내 문구와 검색 영역이 위쪽에 배치됩니다.

#### 중앙에 배치하기

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-12.png" width="70%" alt="위젯 위와 아래에 여유 공간을 추가한 중앙 배치" />
  </picture>
  <br>
  <sub>그림 10-12. 위젯 위와 아래에 여유 공간을 추가한 중앙 배치</sub>
</p>

```python
layout = QVBoxLayout(window)
layout.addStretch()
layout.addWidget(label)
layout.addLayout(row)
layout.addStretch()
```

위쪽과 아래쪽에 남는 공간을 나누어 배정합니다. 그림 속 `layout. =`는 오기이며, 본문의 `layout =`으로 작성합니다.

#### 하단에 배치하기

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-13.png" width="70%" alt="위젯 위에 여유 공간을 추가한 하단 배치" />
  </picture>
  <br>
  <sub>그림 10-13. 위젯 위에 여유 공간을 추가한 하단 배치</sub>
</p>

```python
layout = QVBoxLayout(window)
layout.addStretch()
layout.addWidget(label)
layout.addLayout(row)
```

위쪽의 여유 공간이 늘어나면서 위젯은 아래쪽으로 배치됩니다. 그림 왼쪽의 '위로 밀어줍니다'라는 문구와 달리 실제 배치 방향은 아래쪽입니다. `addStretch()` 영역은 실제 창에 색상이나 테두리가 표시되는 위젯이 아닙니다.

### 4.2 가로 방향 정렬

가로 레이아웃에도 같은 원리를 적용할 수 있습니다. 3.2절의 저장·초기화 버튼을 배치하는 `row` 부분을 다음 중 하나로 교체합니다.

#### 왼쪽에 배치하기

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-14.png" width="80%" alt="버튼 오른쪽에 여유 공간을 추가한 좌측 배치" />
  </picture>
  <br>
  <sub>그림 10-14. 버튼 오른쪽에 여유 공간을 추가한 좌측 배치</sub>
</p>

```python
row = QHBoxLayout()
row.addWidget(save_btn)
row.addWidget(reset_btn)
row.addStretch()
```

#### 오른쪽에 배치하기

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-15.png" width="80%" alt="버튼 왼쪽에 여유 공간을 추가한 우측 배치" />
  </picture>
  <br>
  <sub>그림 10-15. 버튼 왼쪽에 여유 공간을 추가한 우측 배치</sub>
</p>

```python
row = QHBoxLayout()
row.addStretch()
row.addWidget(save_btn)
row.addWidget(reset_btn)
```

버튼의 양쪽에 `addStretch()`를 추가하면 가로 방향의 중앙에 배치할 수 있습니다.

### 4.3 공간 배분 비율

`addWidget()`의 두 번째 인수로 공간 배분 비율(stretch factor)을 지정할 수 있습니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-16.png" width="85%" alt="공간 배분 비율에 따른 위젯의 너비 변화" />
  </picture>
  <br>
  <sub>그림 10-16. 공간 배분 비율에 따른 위젯의 너비 변화</sub>
</p>

```python
row = QHBoxLayout()
row.addWidget(line_edit, 3)
row.addWidget(search_btn, 1)
```

3.3절에서 입력 상자와 검색 버튼을 생성한 뒤 두 위젯만 배치할 때 사용하는 코드입니다. 기존 레이아웃 대신 `row = QHBoxLayout(window)`으로 설정하거나, 이미 있는 상위 레이아웃에 `addLayout(row)`로 추가합니다. 위젯의 크기 제약이 없다면 가로 공간을 대략 3:1로 배분합니다. 1:1이나 2:1로 변경하여 비교할 수 있습니다. 위젯의 최소·최대 크기, 크기 정책 및 간격에 따라 실제 너비의 비율은 달라질 수 있습니다. 그림의 각 비율은 서로 다른 레이아웃을 비교한 것입니다.

### 4.4 위젯의 크기

버튼 크기를 일정하게 유지하거나 입력 상자의 최소 너비를 지정할 때 사용합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-17.png" width="90%" alt="위젯의 고정 크기와 최소·최대 크기" />
  </picture>
  <br>
  <sub>그림 10-17. 위젯의 고정 크기와 최소·최대 크기</sub>
</p>

```python
button.setFixedSize(120, 36)
entry.setMinimumWidth(220)
reset_btn.setMaximumWidth(140)
```

위 코드는 해당 위젯이 생성된 뒤에 작성합니다. `button`과 `reset_btn`은 서로 다른 버튼입니다.

<table align="center">
  <thead>
    <tr><th align="center">메서드</th><th align="center">역할</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>setFixedSize(w, h)</code></td><td align="left">너비와 높이를 고정</td></tr>
    <tr><td align="left"><code>setFixedWidth(w)</code>, <code>setFixedHeight(h)</code></td><td align="left">한 방향의 크기를 고정</td></tr>
    <tr><td align="left"><code>setMinimumSize(w, h)</code></td><td align="left">최소 크기 제한</td></tr>
    <tr><td align="left"><code>setMinimumWidth(w)</code>, <code>setMinimumHeight(h)</code></td><td align="left">한 방향의 최소 크기 제한</td></tr>
    <tr><td align="left"><code>setMaximumSize(w, h)</code></td><td align="left">최대 크기 제한</td></tr>
    <tr><td align="left"><code>setMaximumWidth(w)</code>, <code>setMaximumHeight(h)</code></td><td align="left">한 방향의 최대 크기 제한</td></tr>
  </tbody>
</table>

최소 크기를 지나치게 크게 지정하면 창의 크기를 충분히 줄일 수 없습니다. 입력 상자와 표는 가능한 한 레이아웃에 따라 크기가 변하도록 두는 편이 좋습니다.

### 4.5 여백과 간격

여백(margins)은 레이아웃의 가장자리와 내부 요소 사이의 거리이며, 간격(spacing)은 레이아웃에 추가된 요소 사이의 거리입니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-18.png" width="75%" alt="레이아웃의 여백과 위젯 사이 간격" />
  </picture>
  <br>
  <sub>그림 10-18. 레이아웃의 여백과 위젯 사이 간격</sub>
</p>

```python
layout.setContentsMargins(20, 20, 20, 20)
layout.setSpacing(20)
row.setSpacing(20)
```

`setContentsMargins(left, top, right, bottom)`의 순서는 왼쪽, 위, 오른쪽, 아래입니다. 가로 레이아웃 안의 버튼 사이 간격을 직접 지정하려면 해당 가로 레이아웃에 `setSpacing()`을 호출합니다.

[목차로 이동](#pyside6-guide)

## 5. 위젯의 상태 변경

특정 기능을 아직 사용할 수 없는 경우 버튼을 비활성화하거나, 경로와 같이 변경할 필요가 없는 값은 읽기 전용으로 설정할 수 있습니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-19.png" width="95%" alt="활성화, 비활성화 및 읽기 전용 상태" />
  </picture>
  <br>
  <sub>그림 10-19. 활성화, 비활성화 및 읽기 전용 상태</sub>
</p>

```python
entry.setEnabled(False)  # 입력과 상호작용 제한
entry.setEnabled(True)   # 다시 활성화
entry.setReadOnly(True)  # 내용 확인과 복사는 가능, 편집은 불가
entry.setReadOnly(False) # 다시 편집 허용

button.setEnabled(False)
```

<table align="center">
  <thead>
    <tr><th align="center">상태</th><th align="center">입력·클릭</th><th align="center">비고</th></tr>
  </thead>
  <tbody>
    <tr><td align="left">활성화</td><td align="left">가능</td><td align="left">일반 상태</td></tr>
    <tr><td align="left">비활성화</td><td align="left">사용자 조작 불가</td><td align="left"><code>setEnabled(False)</code></td></tr>
    <tr><td align="left">읽기 전용</td><td align="left">편집 불가</td><td align="left"><code>QLineEdit</code>, <code>QPlainTextEdit</code> 등의 입력 위젯에서 사용</td></tr>
  </tbody>
</table>

그림처럼 버튼까지 비활성화하려면 각각 `setEnabled(False)`를 호출하거나 해당 위젯들을 담은 부모를 비활성화합니다. 읽기 전용은 버튼에 적용하는 기능이 아닙니다. 프로그램에서 `setText()` 등으로 값을 변경하는 것은 가능합니다.

[목차로 이동](#pyside6-guide)

## 6. 이벤트와 함수 연결

버튼 클릭, 입력값 변경과 같이 위젯에서 발생하는 동작은 시그널(signal)로 전달됩니다. 시그널과 연결된 함수는 슬롯(slot)의 역할을 합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-20.png" width="95%" alt="시그널과 슬롯을 통한 화면 갱신 과정" />
  </picture>
  <br>
  <sub>그림 10-20. 시그널과 슬롯을 통한 화면 갱신 과정</sub>
</p>

3.6절의 자료 검색 예제에서 `window.show()` 위에 다음 코드를 추가합니다.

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

`connect(search)`에는 함수 자체를 전달합니다. `connect(search())`로 작성하면 연결하는 시점에 함수가 호출되므로 주의해야 합니다. 그림의 검색 결과 건수는 실제 검색 기능을 연결했을 때 표시할 수 있는 예시이며, 위 코드에서는 입력한 검색어를 표시합니다.

<table align="center">
  <thead>
    <tr><th align="center">시그널</th><th align="center">발생 시점</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>button.clicked</code></td><td align="left">버튼 클릭</td></tr>
    <tr><td align="left"><code>entry.returnPressed</code></td><td align="left">입력 상자에서 Enter 입력</td></tr>
    <tr><td align="left"><code>entry.textChanged</code></td><td align="left">입력 문자열 변경</td></tr>
    <tr><td align="left"><code>combo.currentIndexChanged</code></td><td align="left">선택 항목 변경</td></tr>
    <tr><td align="left"><code>check.toggled</code></td><td align="left">체크 상태 변경</td></tr>
    <tr><td align="left"><code>spin.valueChanged</code></td><td align="left">정수 값 변경</td></tr>
  </tbody>
</table>

입력값이 바뀔 때마다 검색하려면 `entry.textChanged.connect(search)`를 사용합니다. 시그널에 따라 전달하는 인수가 다르지만, 함수에서 필요하지 않은 인수는 생략할 수 있습니다. 파일을 매번 다시 탐색하기보다는 이미 수집한 목록에 조회 조건을 적용합니다.

[목차로 이동](#pyside6-guide)

## 7. 데이터를 표에 표시하기

### 7.1 표의 행과 열

`QTableWidget`은 여러 행과 열로 이루어진 표를 표시합니다. 각 칸에 들어갈 항목은 `QTableWidgetItem`으로 생성합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-21.png" width="90%" alt="QTableWidget의 행, 열, 헤더 및 항목" />
  </picture>
  <br>
  <sub>그림 10-21. QTableWidget의 행, 열, 헤더 및 항목</sub>
</p>

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QVBoxLayout,
    QTableWidget, QTableWidgetItem, QAbstractItemView
)

files = [
    ("안내.txt", ".txt", "문서"),
    ("발표자료.pdf", ".pdf", "학습"),
    ("풍경.png", ".png", "사진"),
    ("실험결과.csv", ".csv", "데이터")
]

app = QApplication([])
window = QWidget()
window.setWindowTitle("파일 목록")
window.resize(540, 260)

table = QTableWidget(len(files), 3)
table.setHorizontalHeaderLabels(["파일 이름", "확장자", "분류"])
table.setVerticalHeaderLabels([str(i) for i in range(len(files))])
table.setEditTriggers(QAbstractItemView.EditTrigger.NoEditTriggers)
table.horizontalHeader().setStretchLastSection(True)

for i, row in enumerate(files):
    for j, value in enumerate(row):
        table.setItem(i, j, QTableWidgetItem(str(value)))

layout = QVBoxLayout(window)
layout.addWidget(table)

window.show()
app.exec()
```

행과 열의 인덱스는 0부터 시작합니다. 그림과 같이 세로 헤더를 0부터 표시하려면 `setVerticalHeaderLabels()`로 지정합니다. 기본 세로 헤더는 보통 1부터 표시되므로 내부 인덱스와 혼동하지 않도록 합니다. 위 예제에서는 텍스트만 표시하며, 그림에 있는 파일 아이콘은 별도로 지정해야 합니다.

<table align="center">
  <thead>
    <tr><th align="center">메서드</th><th align="center">역할</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>setColumnCount(n)</code></td><td align="left">열 개수 지정</td></tr>
    <tr><td align="left"><code>setRowCount(n)</code></td><td align="left">행 개수 지정</td></tr>
    <tr><td align="left"><code>setHorizontalHeaderLabels(labels)</code></td><td align="left">열 제목 지정</td></tr>
    <tr><td align="left"><code>setItem(r, c, item)</code></td><td align="left">지정한 칸에 항목 추가</td></tr>
    <tr><td align="left"><code>item(r, c)</code></td><td align="left">지정한 칸의 항목 가져오기</td></tr>
    <tr><td align="left"><code>currentRow()</code></td><td align="left">현재 선택된 행의 인덱스 반환, 선택이 없으면 <code>-1</code></td></tr>
  </tbody>
</table>

선택한 항목의 문자열은 `item.text()`로 가져옵니다. 해당 칸에 항목이 없는 경우 `table.item()`이 `None`을 반환할 수 있습니다.

### 7.2 조회 결과로 표 갱신하기

검색 조건이 바뀌면 원본 데이터는 그대로 유지한 채 조건에 맞는 목록만 표에 다시 표시합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-22.png" width="100%" alt="검색 조건에 따른 표의 갱신 과정" />
  </picture>
  <br>
  <sub>그림 10-22. 검색 조건에 따른 표의 갱신 과정</sub>
</p>

아래 코드는 별도의 클래스 정의 없이 작성한 예제입니다. 그림의 `self.table`은 클래스 내부에서 사용하는 표현으로, 여기서는 `table`을 사용합니다. 7.1절에서 표에 데이터를 넣는 반복문을 다음 코드로 교체합니다. 그림과 같이 전체 목록을 다섯 건으로 만들기 위해 `main.py`를 한 건 추가합니다.

```python
files.append(("main.py", ".py", "코드"))

def show_rows(rows):
    table.setRowCount(0)
    table.setRowCount(len(rows))
    table.setVerticalHeaderLabels([str(i) for i in range(len(rows))])
    for i, row in enumerate(rows):
        for j, value in enumerate(row):
            table.setItem(i, j, QTableWidgetItem(str(value)))

show_rows(files)
```

기존 행을 제거한 다음 조회 결과의 개수만큼 행을 만들고, 각 칸을 채웁니다. 예를 들어 다음과 같이 이미 수집한 목록에서 PDF 항목만 골라 전달할 수 있습니다.

```python
result = []
for row in files:
    if row[1] == ".pdf":
        result.append(row)

show_rows(result)
```

조회 결과가 없는 경우에는 빈 목록을 전달합니다. 표의 행을 제거해도 `files`의 원본 데이터는 변경되지 않습니다. 그림의 `insertRow()`를 사용하는 방법도 있지만, 개수를 미리 알 수 있다면 위처럼 `setRowCount()`로 한 번에 지정할 수 있습니다. 실제 프로젝트에서는 파일 탐색과 검색 함수를 별도로 작성하여 그 반환값을 표에 표시합니다.

[목차로 이동](#pyside6-guide)

## 8. 대화상자

대화상자는 사용자가 폴더를 선택하거나, 프로그램이 작업 결과 또는 오류를 알릴 때 사용합니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-23.png" width="100%" alt="폴더 선택 창과 안내·오류 메시지 창" />
  </picture>
  <br>
  <sub>그림 10-23. 폴더 선택 창과 안내·오류 메시지 창</sub>
</p>

### 폴더 선택

`QFileDialog.getExistingDirectory()`는 선택한 폴더의 경로를 문자열로 반환합니다. 취소하면 빈 문자열을 반환하므로 이전에 선택한 경로를 유지하도록 처리합니다.

다음 예제는 선택한 경로를 읽기 전용 입력 상자에 표시합니다.

```python
from PySide6.QtWidgets import (
    QApplication, QWidget, QLineEdit, QPushButton,
    QHBoxLayout, QFileDialog
)

app = QApplication([])
window = QWidget()
window.setWindowTitle("폴더 선택")
window.resize(480, 100)

path_entry = QLineEdit()
path_entry.setReadOnly(True)
button = QPushButton("폴더 선택")

def choose_folder():
    folder = QFileDialog.getExistingDirectory(window, "폴더 선택")
    if folder:
        path_entry.setText(folder)

layout = QHBoxLayout(window)
layout.addWidget(path_entry)
layout.addWidget(button)
button.clicked.connect(choose_folder)

window.show()
app.exec()
```

### 메시지 창

작업이 완료되었거나 오류가 발생했을 때 메시지 창을 표시할 수 있습니다. 다음 코드는 실제 작업 결과를 확인한 뒤 해당 상황에서 호출합니다.

```python
from PySide6.QtWidgets import QMessageBox

QMessageBox.information(window, "안내", "파일을 저장했습니다.")
QMessageBox.warning(window, "주의", "폴더를 먼저 선택하세요.")
QMessageBox.critical(window, "오류", "파일을 찾을 수 없습니다.")
```

각 호출은 메시지 창을 하나씩 표시합니다. 첫 번째 인수 `window`는 메시지 창의 부모 위젯, 두 번째는 제목, 세 번째는 내용입니다.

[목차로 이동](#pyside6-guide)

## 9. QSS 스타일링

Qt Style Sheets(QSS)는 위젯의 색상, 글꼴, 테두리 등을 변경하는 데 사용합니다. 화면의 배치와 기능이 완성된 후 필요한 부분부터 적용하는 것이 좋습니다.

<p align="center">
  <picture>
    <img src="./assets/pyside6/fig-24.png" width="95%" alt="QSS 적용 전후의 위젯 디자인 비교" />
  </picture>
  <br>
  <sub>그림 10-24. QSS 적용 전후의 위젯 디자인 비교</sub>
</p>

3.6절의 자료 검색 예제에서 `window.show()` 위에 다음 코드를 추가합니다. `window.setStyleSheet()`를 호출하면 기본 창과 그 안의 대상 위젯에 스타일이 적용됩니다.

```python
window.setStyleSheet("""
    QLabel {
        color: #0B388C;
        font-size: 14px;
        font-weight: bold;
    }
    QLineEdit {
        background-color: #EEF6FF;
        border: 2px solid #6EA8FE;
        border-radius: 8px;
        padding: 6px 10px;
    }
    QPushButton {
        background-color: #2F80ED;
        color: white;
        border: 1px solid #2F80ED;
        border-radius: 8px;
        padding: 6px 16px;
        font-weight: bold;
    }
    QPushButton:hover {
        background-color: #246AC7;
    }
    QPushButton:disabled {
        background-color: #D9DDE3;
        color: #727780;
        border-color: #D9DDE3;
    }
""")
```

<table align="center">
  <thead>
    <tr><th align="center">속성</th><th align="center">역할</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>color</code></td><td align="left">글자색</td></tr>
    <tr><td align="left"><code>background-color</code></td><td align="left">배경색</td></tr>
    <tr><td align="left"><code>font-size</code>, <code>font-weight</code></td><td align="left">글자 크기 및 굵기</td></tr>
    <tr><td align="left"><code>border</code></td><td align="left">테두리의 굵기, 종류 및 색상</td></tr>
    <tr><td align="left"><code>border-radius</code></td><td align="left">모서리의 둥근 정도</td></tr>
    <tr><td align="left"><code>padding</code></td><td align="left">위젯 내부의 여백</td></tr>
  </tbody>
</table>

`:hover`는 마우스를 올렸을 때, `:disabled`는 비활성화 상태에 적용하는 선택자입니다. 특정 버튼 하나에만 적용하려면 `button.setStyleSheet()`를 사용할 수 있습니다. 기본 스타일로 돌아가려면 `window.setStyleSheet("")`로 제거합니다.

기본 위젯의 테두리와 글꼴은 운영체제와 Qt 스타일에 따라 다릅니다. 일반적인 QSS로는 운영체제가 그리는 제목 표시줄을 변경하지 않으므로 그림의 제목 표시줄 색상 차이는 비교를 위한 표현입니다. QSS는 이번 프로젝트의 필수 구현 사항이 아닙니다.

[목차로 이동](#pyside6-guide)

## 10. 자주 발생하는 문제

<table align="center">
  <thead>
    <tr><th align="center">증상</th><th align="center">확인할 내용</th></tr>
  </thead>
  <tbody>
    <tr><td align="left"><code>ModuleNotFoundError: No module named 'PySide6'</code></td><td align="left">설치한 Python과 실행하는 Python이 같은지 확인합니다.</td></tr>
    <tr><td align="left">창이 나타나지 않음</td><td align="left"><code>window.show()</code>와 <code>app.exec()</code>가 있는지 확인합니다.</td></tr>
    <tr><td align="left">위젯이 보이지 않음</td><td align="left">부모 위젯 또는 레이아웃에 추가했는지 확인합니다.</td></tr>
    <tr><td align="left">레이아웃 경고 발생</td><td align="left">하나의 창에 서로 다른 최상위 레이아웃을 중복 설정하지 않았는지 확인합니다.</td></tr>
    <tr><td align="left">버튼을 누르기 전에 함수 실행</td><td align="left"><code>connect(func())</code>가 아닌 <code>connect(func)</code>로 작성합니다.</td></tr>
    <tr><td align="left">위젯이 예상한 위치에 놓이지 않음</td><td align="left">레이아웃의 방향, 추가 순서, Stretch 및 크기 제한을 확인합니다.</td></tr>
    <tr><td align="left">검색할 때마다 표에 행이 중복됨</td><td align="left">기존 행을 제거한 뒤 조회 결과를 다시 표시합니다.</td></tr>
    <tr><td align="left">폴더 선택을 취소했는데 기존 경로가 사라짐</td><td align="left">반환값이 빈 문자열이면 기존 데이터를 변경하지 않습니다.</td></tr>
    <tr><td align="left">창이 응답하지 않음</td><td align="left">오래 걸리는 탐색이나 반복문이 GUI 이벤트 처리를 막고 있는지 확인합니다.</td></tr>
  </tbody>
</table>

## Reference

- [Qt for Python — Getting Started](https://doc.qt.io/qtforpython-6/gettingstarted.html)
- [Qt Widgets](https://doc.qt.io/qtforpython-6/PySide6/QtWidgets/index.html)
- [Layout Management](https://doc.qt.io/qt-6/layout.html)
- [Signals and Slots](https://doc.qt.io/qtforpython-6/tutorials/basictutorial/signals_and_slots.html)
- [Qt Style Sheets](https://doc.qt.io/qt-6/stylesheet.html)

---

<p align="center"><a href="./Data_Processing.md">← 이전</a> &nbsp;·&nbsp; <a href="./README.md">Week 10</a> &nbsp;·&nbsp; <a href="./GUI_Integration.md">다음 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
