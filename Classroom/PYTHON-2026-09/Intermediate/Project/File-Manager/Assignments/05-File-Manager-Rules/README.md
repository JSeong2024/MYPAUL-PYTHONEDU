<p align="center"><strong>과제 05</strong></p>
<h1 align="center">축제 요청 자동 분류 규칙 적용하기</h1>
<p align="center"><a href="../README.md">과제 목록</a> &nbsp;·&nbsp; <a href="../../Resources/05-Automatic-Classification-Rules/README.md">학습자료 05</a></p>

---

<p>축제 운영팀은 요청을 사전에 정의된 규칙에 따라 자동 분류하려고 합니다. 샘플 요청을 한 건씩 검사하고, 우선순위에 따라 담당 분류를 결정하는 함수를 작성하세요.</p>

<h2 id="prepare">요청 목록</h2>

<table align="center">
  <thead>
    <tr><th align="center">요청 번호</th><th align="left">신청 부스</th><th align="left">요청 항목</th><th align="left">요청 종류</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>R101</code></td><td align="left">전시부</td><td align="left">멀티탭 지원</td><td align="left">전기</td></tr>
    <tr><td align="center"><code>R102</code></td><td align="left">체험부</td><td align="left">멀티탭 지원</td><td align="left">전기</td></tr>
    <tr><td align="center"><code>R103</code></td><td align="left">안내부</td><td align="left">의자 추가 지원</td><td align="left">비품</td></tr>
  </tbody>
</table>

<p><code>R102</code>에만 ‘개장 전’ 메모가 있습니다. 아래 시작 코드는 과제 04의 저장 파일 없이 실행할 수 있습니다.</p>

<h2 id="rules">자동 분류 규칙</h2>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="left">검사 조건</th><th align="left">담당 분류</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="left">메모에 <code>개장 전</code>이 포함된 경우</td><td align="left">우선 처리</td></tr>
    <tr><td align="center">2</td><td align="left">요청 종류가 <code>전기</code>와 일치하는 경우</td><td align="left">전기 지원</td></tr>
    <tr><td align="center">3</td><td align="left">요청 항목에 <code>의자</code>가 포함된 경우</td><td align="left">비품 지원</td></tr>
  </tbody>
</table>

<h2 id="spec">요구사항</h2>

<ol>
  <li><code>classify_request(request, rules)</code> 함수에서 규칙을 위에서부터 차례로 검사하세요.</li>
  <li>처음 일치한 규칙의 담당 분류를 반환하세요. 끝까지 일치한 규칙이 없으면 <code>미분류</code>를 반환합니다.</li>
  <li>요청마다 함수를 호출해 요청 번호와 담당 분류를 터미널에 표시하세요.</li>
</ol>

<p>아래 코드를 <code>classify_festival_requests.py</code>로 저장한 뒤 함수의 TODO를 채우세요.</p>

<pre><code class="language-python">requests = [
    {"id": "R101", "booth": "전시부", "item": "멀티탭 지원", "kind": "전기", "memo": ""},
    {"id": "R102", "booth": "체험부", "item": "멀티탭 지원", "kind": "전기", "memo": "개장 전"},
    {"id": "R103", "booth": "안내부", "item": "의자 추가 지원", "kind": "비품", "memo": ""},
]

rules = [
    {"field": "memo", "operator": "contains", "value": "개장 전", "category": "우선 처리"},
    {"field": "kind", "operator": "equals", "value": "전기", "category": "전기 지원"},
    {"field": "item", "operator": "contains", "value": "의자", "category": "비품 지원"},
]


def classify_request(request, rules):
    # TODO: 규칙을 순서대로 검사하고 담당 분류를 반환하세요.
    pass


for request in requests:
    print(request["id"], classify_request(request, rules))</code></pre>

<h2 id="check">실행 점검</h2>

<table align="center">
  <thead>
    <tr><th align="center">요청 번호</th><th align="left">일치하는 규칙</th><th align="left">기대 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>R101</code></td><td align="left">2번</td><td align="left">전기 지원</td></tr>
    <tr><td align="center"><code>R102</code></td><td align="left">1번, 2번</td><td align="left">우선 처리</td></tr>
    <tr><td align="center"><code>R103</code></td><td align="left">3번</td><td align="left">비품 지원</td></tr>
  </tbody>
</table>

<p>추가로 메모가 비어 있고, 요청 항목이 ‘안내 책자 지원’, 요청 종류가 ‘인쇄’인 요청을 함수에 전달하세요. 세 조건에 모두 해당하지 않으므로 ‘미분류’가 반환되어야 합니다.</p>

<h2 id="submit">제출</h2>

<p><code>classify_festival_requests.py</code>와 실행 결과를 제출하세요. <code>R102</code>가 두 조건에 맞는데도 ‘우선 처리’로 분류되는 이유를 한 줄로 설명하세요.</p>

<p>이미 프로젝트 연계형을 진행한 경우 <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/36b76b4bd449b394a65fe0d39e6b26db38636ba1/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager/Assignments/05-File-Manager-Rules/README.md">기존 과제 05 안내</a>에 따라 제출해도 됩니다.</p>

---

<p align="center"><a href="../04-File-Manager-Metadata/README.md">← 이전 과제</a> &nbsp;│&nbsp; <a href="../README.md">과제 목록</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
