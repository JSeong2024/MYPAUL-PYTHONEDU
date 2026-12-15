<p align="center"><strong>과제 05</strong></p>
<h1 align="center">축제 요청 자동 분류 규칙 적용하기</h1>
<p align="center"><a href="../../Resources/05-Automatic-Classification-Rules/README.md">학습자료 05</a></p>

---

<p>축제 운영팀에서는 접수된 요청을 미리 정해 둔 규칙에 따라 자동으로 분류하려고 합니다. 예를 들어 메모에 ‘개장 전’이 포함된 요청은 ‘개장 전 준비’로, 지원 분야가 ‘전기’인 요청은 ‘전기 지원’으로 분류합니다.</p>

<p>각 요청에 대해 규칙을 순서대로 검사하고, 처음 일치한 규칙의 분류 결과를 반환하는 함수를 작성하세요.</p>

<h2 id="prepare">요청 목록</h2>

<table align="center">
  <thead>
    <tr><th align="center">요청 번호</th><th align="left">신청 부스</th><th align="left">요청 항목</th><th align="left">지원 분야</th></tr>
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
    <tr><th align="center">순서</th><th align="left">검사 조건</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="left">메모에 <code>개장 전</code>이 포함된 경우</td><td align="left">개장 전 준비</td></tr>
    <tr><td align="center">2</td><td align="left">지원 분야가 <code>전기</code>와 일치하는 경우</td><td align="left">전기 지원</td></tr>
    <tr><td align="center">3</td><td align="left">요청 항목에 <code>의자</code>가 포함된 경우</td><td align="left">비품 지원</td></tr>
  </tbody>
</table>

<p align="center">
  <picture>
    <img src="images/festival-request-rule-order.svg" width="100%" alt="축제 요청별로 세 가지 자동 분류 규칙을 순서대로 검사하고 처음 일치한 규칙의 분류 결과를 반환하는 과정">
  </picture>
</p>

<h2 id="spec">구현 요구사항</h2>

<ol>
  <li><code>classify_request(request, rules)</code> 함수에서 첫 번째 규칙부터 순서대로 검사하세요.</li>
  <li>처음 일치한 규칙의 분류 결과를 반환하세요. 모든 규칙을 검사해도 맞는 조건이 없다면 ‘미분류’를 반환합니다.</li>
  <li>각 요청에 대해 함수를 호출하고, 요청 번호와 분류 결과를 터미널에 표시하세요.</li>
</ol>

<h2 id="starter">시작 코드</h2>

<p>아래 코드를 <code>classify_festival_requests.py</code>로 저장한 뒤 <code>classify_request()</code> 함수의 TODO를 채우세요.</p>

<pre><code class="language-python">requests = [
    {"id": "R101", "booth": "전시부", "item": "멀티탭 지원", "kind": "전기", "memo": ""},
    {"id": "R102", "booth": "체험부", "item": "멀티탭 지원", "kind": "전기", "memo": "개장 전"},
    {"id": "R103", "booth": "안내부", "item": "의자 추가 지원", "kind": "비품", "memo": ""},
]

rules = [
    {"field": "memo", "operator": "contains", "value": "개장 전", "category": "개장 전 준비"},
    {"field": "kind", "operator": "equals", "value": "전기", "category": "전기 지원"},
    {"field": "item", "operator": "contains", "value": "의자", "category": "비품 지원"},
]


def classify_request(request, rules):
    # TODO: 규칙을 순서대로 검사하고 분류 결과를 반환하세요.
    pass
</code></pre>

<h2 id="example">실행 예시</h2>

<p>함수 구현을 완료한 뒤 아래 예시 코드를 프로그램 하단에 추가하여 실행하세요.</p>

<h3>예시 1. 자동 분류 규칙 적용</h3>

<pre><code class="language-python">for request in requests:
    print(request["id"], classify_request(request, rules))
</code></pre>

<p><strong>실행 결과</strong></p>

<pre><code>R101 전기 지원
R102 개장 전 준비
R103 비품 지원</code></pre>

<h3>예시 2. 일치하는 규칙이 없는 요청</h3>

<pre><code class="language-python">request = {
    "id": "R104", "booth": "안내부", "item": "안내 책자 지원",
    "kind": "인쇄", "memo": "",
}

print(request["id"], classify_request(request, rules))
</code></pre>

<p><strong>실행 결과</strong></p>

<pre><code>R104 미분류</code></pre>

<h2 id="check">실행 점검</h2>

<p>각 요청이 어떤 규칙의 조건에 맞는지, 실제로 어떤 규칙이 적용되는지 확인하세요.</p>

<table align="center">
  <thead>
    <tr><th align="center">요청 번호</th><th align="center">조건에 맞는 규칙</th><th align="center">적용된 규칙</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>R101</code></td><td>2번</td><td align="center">2번</td><td align="left">전기 지원</td></tr>
    <tr><td align="center"><code>R102</code></td><td>1번, 2번</td><td align="center">1번</td><td align="left">개장 전 준비</td></tr>
    <tr><td align="center"><code>R103</code></td><td>3번</td><td align="center">3번</td><td align="left">비품 지원</td></tr>
    <tr><td align="center"><code>R104</code></td><td>없음</td><td align="center">없음</td><td align="left">미분류</td></tr>
  </tbody>
</table>

<p><code>R102</code>처럼 여러 규칙의 조건에 맞는 요청은 처음 일치한 규칙에서 검사가 종료되는지 확인하세요.</p>

<h2 id="submit">제출 안내</h2>

<p><code>classify_festival_requests.py</code>와 실행 결과를 제출하세요. <code>R102</code>가 두 조건에 맞는데도 ‘개장 전 준비’로 분류되는 이유를 한 줄로 설명하세요.</p>

---

<p align="center"><a href="../04-File-Manager-Metadata/README.md">← 이전 과제</a> &nbsp;│&nbsp; <a href="../06-Festival-Category-Cleanup/README.md">다음 과제 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
