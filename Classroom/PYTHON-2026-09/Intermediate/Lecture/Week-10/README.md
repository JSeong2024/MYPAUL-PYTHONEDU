# Week 10 — File System & Data Processing

<p align="center"><a href="../Week-09/">← Week 09</a> &nbsp;│&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내</a> &nbsp;│&nbsp; <a href="https://jseong2024.github.io/MYPAUL-PYTHONEDU/docs/2026-09/intermediate/file-manager/">프로젝트 페이지</a></p>

파일 시스템을 탐색하고, 수집한 파일 정보를 검색과 필터링에 활용합니다. 이번 차시부터 File Manager의 화면은 PySide6로 구성합니다.

## Learning Materials

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="center">학습자료</th><th align="center">주요 내용</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">01</td><td align="center"><a href="./File_System.md"><strong>File System</strong></a></td><td align="center">경로, 폴더 및 하위 폴더 탐색, 탐색 상한</td></tr>
    <tr><td align="center">02</td><td align="center"><a href="./Data_Processing.md"><strong>Data Processing</strong></a></td><td align="center">파일 정보 구성, 검색, 필터링 및 함수</td></tr>
    <tr><td align="center">03</td><td align="center"><a href="./PySide6_Guide.md"><strong>PySide6 Guide</strong></a></td><td align="center">기본 창, 위젯, 레이아웃, 이벤트 연결</td></tr>
    <tr><td align="center">04</td><td align="center"><a href="./GUI_Integration.md"><strong>GUI Integration</strong></a></td><td align="center">폴더 선택, 목록 표시, 이벤트 및 화면 갱신</td></tr>
  </tbody>
</table>

## 실습 준비

로컬 Python 3.12 이상과 PySide6(Qt Widgets)를 사용합니다. Week 09에서 학습한 Tkinter의 위젯과 이벤트 개념은 그대로 활용하되, 이번 프로젝트의 화면은 PySide6로 작성합니다.

저장소에서 Code → Download ZIP으로 내려받은 뒤 [실습 폴더](./practice/)를 별도의 작업 위치에 복사하세요. VS Code에서 복사한 `practice` 폴더를 열고, Python 파일은 `sample_files`와 같은 위치에 작성합니다.

터미널에서 다음 명령을 실행하여 실습용 가상 환경을 구성합니다. (Windows 기준)

```bash
python -m venv .venv
.venv\Scripts\python.exe -m pip install PySide6
.venv\Scripts\python.exe -c "import PySide6; print(PySide6.__version__)"
```

위 명령은 VS Code의 PowerShell 또는 명령 프롬프트에서 실행할 수 있습니다. VS Code의 Python 인터프리터 선택 메뉴에서 `.venv\Scripts\python.exe`를 선택하세요. 터미널에 가상 환경이 활성화되어 있지 않다면 실습 파일도 `.venv\Scripts\python.exe 파일이름.py`로 실행합니다.

설치가 완료되면 [PySide6 Guide](./PySide6_Guide.md)의 기본 창 예제를 실행하세요. Qt Designer나 별도의 Qt SDK를 설치할 필요는 없습니다.

자료를 차례로 읽고 LAB 10.1~10.3을 진행하세요. 프로젝트에서 사용하는 데이터 구조와 화면 배치는 직접 설계합니다.

## Mini Project — File Manager

이번 차시에서는 실제 파일을 조회하는 기능을 구현합니다.

<table align="center">
  <thead>
    <tr>
      <th>진행 점검</th>
      <th>확인할 내용</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">파일 탐색</td>
      <td>지정 폴더와 하위 폴더의 파일을 확인하고 수집 상한에 맞게 처리</td>
    </tr>
    <tr>
      <td align="center">검색 및 필터</td>
      <td>파일 이름·메모로 검색하고 확장자 조건과 함께 조회</td>
    </tr>
    <tr>
      <td align="center">GUI 연결</td>
      <td>폴더 선택, 파일 목록 표시, 새로고침 및 조건 초기화</td>
    </tr>
    <tr>
      <td align="center">예외 처리</td>
      <td>선택 취소, 빈 폴더, 잘못된 탐색 상한, 접근 실패 처리</td>
    </tr>
  </tbody>
</table>

프로젝트의 전체 요구사항과 제출 기준은 [Project Guide](../Week-09/Project_Guide.md)를 참고하세요. 수업 중 구현한 기능은 [학습자료 03](../../Project/File-Manager/Resources/03-Record-Management/) 및 [과제 03](../../Project/File-Manager/Assignments/03-Lost-and-Found/)과 함께 복습할 수 있습니다.

---

<p align="center"><a href="../">← Lecture 목록</a> &nbsp;·&nbsp; <a href="./File_System.md">File System →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
