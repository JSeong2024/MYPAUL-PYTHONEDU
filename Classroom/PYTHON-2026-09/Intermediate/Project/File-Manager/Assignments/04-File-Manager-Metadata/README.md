<p align="center"><strong>과제 04</strong></p>
<h1 align="center">같은 이름의 축제 요청 구분하기</h1>
<p align="center"><a href="../README.md">과제 목록</a> &nbsp;·&nbsp; <a href="../../Resources/04-File-Metadata/README.md">학습자료 04</a></p>

---

<p>축제 준비위원회에 전시부와 체험부가 각각 ‘멀티탭 지원’을 요청했습니다. 체험부 요청에만 ‘개장 전’이라는 메모를 남기고, 두 요청의 담당 분류를 따로 관리하는 프로그램을 작성하세요.</p>

<h2 id="prepare">요청 목록</h2>

<table align="center">
  <thead>
    <tr><th align="center">요청 번호</th><th align="center">신청 부스</th><th align="center">요청 항목</th><th align="center">요청 종류</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>R101</code></td><td align="center">전시부</td><td align="center">멀티탭 지원</td><td align="center">전기</td></tr>
    <tr><td align="center"><code>R102</code></td><td align="center">체험부</td><td align="center">멀티탭 지원</td><td align="center">전기</td></tr>
    <tr><td align="center"><code>R103</code></td><td align="center">안내부</td><td align="center">의자 추가 지원</td><td align="center">비품</td></tr>
  </tbody>
</table>

<p>아래 데이터를 <code>festival_requests.py</code>에 붙여넣고 시작하세요. 각 요청의 메모와 수동 분류는 처음에 비어 있습니다.</p>

<pre><code class="language-python">requests = [
    {
        "id": "R101", "booth": "전시부", "item": "멀티탭 지원",
        "kind": "전기", "memo": "", "manual_category": "",
    },
    {
        "id": "R102", "booth": "체험부", "item": "멀티탭 지원",
        "kind": "전기", "memo": "", "manual_category": "",
    },
    {
        "id": "R103", "booth": "안내부", "item": "의자 추가 지원",
        "kind": "비품", "memo": "", "manual_category": "",
    },
]

default_categories = {"전기": "전기 지원", "비품": "비품 지원"}</code></pre>

<h2 id="spec">요구사항</h2>

<ol>
  <li>요청 번호로 한 건을 찾아 메모를 작성하거나 수정하세요. 존재하지 않는 요청 번호는 안내를 표시하고 기존 기록을 유지합니다.</li>
  <li>요청 한 건에 담당 분류를 직접 지정하거나 해제하세요. 수동 분류가 있으면 그 값을 우선 표시하고, 해제하면 요청 종류에 따라 ‘전기 지원’ 또는 ‘비품 지원’을 표시합니다. 기본 분류가 없는 종류는 ‘미분류’로 표시합니다.</li>
  <li>요청 목록을 <code>festival_requests.json</code>에 저장하세요. 다시 실행할 때 저장 파일이 있으면 그 내용을 불러오고, 첫 실행처럼 파일이 없으면 시작 데이터를 사용합니다.</li>
  <li>각 요청의 번호, 메모, 현재 담당 분류를 터미널에서 확인할 수 있게 하세요. 점검용 호출을 코드에 적어 실행해도 됩니다.</li>
</ol>

<details>
<summary>구현 순서가 막힐 때</summary>

<p>먼저 <code>R102</code>를 찾아 메모 한 건만 바꿔 보세요. 그 다음 요청 한 건을 받아 현재 담당 분류를 반환하는 함수를 작성하세요. 두 기능을 실행해 본 뒤 JSON 저장과 불러오기를 연결합니다.</p>

</details>

<h2 id="check">실행 점검</h2>

<p>저장한 기록이 없는 상태에서 아래 순서로 확인하세요.</p>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="center">조작</th><th align="center">기대 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="center"><code>R102</code>에만 ‘개장 전’ 메모 입력</td><td align="center"><code>R102</code>에만 메모가 표시되고 <code>R101</code>의 메모는 비어 있음</td></tr>
    <tr><td align="center">2</td><td align="center"><code>R102</code>를 ‘우선 처리’로 직접 지정</td><td align="center"><code>R102</code>는 ‘우선 처리’, <code>R101</code>은 ‘전기 지원’, <code>R103</code>은 ‘비품 지원’</td></tr>
    <tr><td align="center">3</td><td align="center">요청 목록을 저장한 뒤 종료하고 다시 실행</td><td align="center"><code>R102</code>의 메모 ‘개장 전’과 수동 분류 ‘우선 처리’가 복원됨</td></tr>
    <tr><td align="center">4</td><td align="center"><code>R102</code>의 수동 분류 해제</td><td align="center">‘전기 지원’으로 돌아가고 메모 ‘개장 전’은 유지됨</td></tr>
  </tbody>
</table>

<h2 id="submit">제출</h2>

<p><code>festival_requests.py</code>와 실행 점검 결과를 제출하세요. 점검 결과에는 두 멀티탭 요청을 구별한 값과 재실행 후 복원된 메모·분류를 적어 주세요.</p>

<p>이미 프로젝트 연계형을 진행한 경우 <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/8f60a5f5d9c5f5ed5be07039e8f57fa14df921bf/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager/Assignments/04-File-Manager-Metadata/README.md">기존 과제 04 안내</a>에 따라 제출해도 됩니다.</p>

---

<p align="center"><a href="../03-Lost-and-Found/README.md">← 이전 과제</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
