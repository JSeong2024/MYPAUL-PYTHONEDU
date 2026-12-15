<p align="center"><strong>학습자료 05</strong></p>
<h1 align="center">자동 분류 규칙 설정하고 적용하기</h1>
<p align="center"><a href="../README.md">학습자료 목록</a> &nbsp;·&nbsp; <a href="../../Assignments/05-File-Manager-Rules/README.md">과제 05</a></p>

---

<p>도서부의 겨울 책 교환 폴더에는 원고와 게시본, 포스터가 있습니다. 두 안내문은 모두 <code>.txt</code> 파일입니다. 게시본에만 ‘배포용 최종본’이라는 메모가 있다면, 게시본을 ‘배포 자료’로 따로 분류하려면 어떤 규칙이 필요할까요?</p>

<h2 id="rule-fields">1. 규칙의 세 항목 정하기</h2>

<p>규칙 하나에 <strong>검사할 항목</strong>, <strong>비교할 값</strong>, <strong>지정할 카테고리</strong>를 저장합니다. 파일명과 메모에서는 문구가 포함되어 있는지 확인합니다. 확장자는 전체 값이 같은지 확인하며, 앞의 마침표 유무와 영문 대소문자 차이는 구분하지 않습니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="center">검사할 항목</th><th align="center">비교할 값</th><th align="center">카테고리</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="center">메모에 포함</td><td align="center"><code>배포</code></td><td align="center">배포 자료</td></tr>
    <tr><td align="center">2</td><td align="center">확장자 일치</td><td align="center"><code>txt</code></td><td align="center">문서</td></tr>
    <tr><td align="center">3</td><td align="center">파일명에 포함</td><td align="center"><code>포스터</code></td><td align="center">홍보 자료</td></tr>
  </tbody>
</table>

<p>첫 번째 규칙을 딕셔너리 한 건으로 표현하면 아래와 같습니다. 여러 규칙을 순서대로 적용하려면 이런 딕셔너리를 리스트에 담을 수 있습니다.</p>

<pre><code class="language-python">rule = {"field": "memo", "value": "배포", "category": "배포 자료"}</code></pre>

<h2 id="rule-order">2. 여러 규칙이 맞을 때 하나 고르기</h2>

<p>이 예시에서는 표의 위에서부터 검사해 <strong>처음 일치한 규칙</strong>을 적용합니다. <code>원고/안내문.txt</code>에는 ‘배포’ 메모가 없으므로 ‘문서’로 표시됩니다. <code>게시/안내문.txt</code>에는 1번과 2번이 모두 맞으므로 ‘배포 자료’가 표시됩니다. <code>이미지/포스터.jpg</code>는 3번과 일치해 ‘홍보 자료’가 됩니다.</p>

<p>게시본의 수동 분류를 ‘보관’으로 지정하면 자동 분류를 다시 실행해도 ‘보관’이 유지됩니다. 수동 분류를 해제하면 현재 규칙을 다시 적용하고, 맞는 규칙이 없으면 ‘미분류’로 표시합니다.</p>

<h2 id="validate-rule">3. 규칙을 목록에 넣기 전에 확인하기</h2>

<p>비교할 값에 <code>strip()</code>을 적용한 뒤 빈 문자열이면 등록을 막습니다. 빈 문자열을 포함 조건에 그대로 사용하면 모든 문자열이 조건에 맞을 수 있습니다. 카테고리가 등록된 목록에 있는지도 확인하세요. 조건을 충족하지 않으면 안내를 표시하고 기존 규칙 목록을 유지합니다.</p>

<h2 id="refresh-rules">4. 변경한 규칙 적용하고 다시 불러오기</h2>

<p>규칙을 수정하거나 삭제한 뒤 현재 파일 목록에 다시 적용합니다. 예를 들어 1번 규칙을 삭제하면, 수동 분류가 없는 게시본은 남은 확장자 규칙에 따라 ‘문서’로 바뀝니다. 게시본의 메모는 그대로 유지됩니다.</p>

<p>설정 JSON에는 규칙과 적용 순서를 기록합니다. 다시 실행하면 저장된 규칙을 읽고, 현재 파일 정보와 메모를 기준으로 자동 분류를 다시 계산합니다.</p>

<h2 id="check">확인 문제</h2>

<h3>01. 조건이 겹치는 파일</h3>

<p>‘배포용 최종본’ 메모가 있는 <code>게시/안내문.TXT</code>에는 두 규칙이 맞습니다. 어느 카테고리가 표시되나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> ‘배포 자료’가 표시됩니다.</p>
<p><strong>해설</strong> 메모 조건과 확장자 조건이 모두 맞으며, 위에서 먼저 일치한 1번 규칙을 적용합니다.</p>

</details>

<h3>02. 공백만 입력한 규칙</h3>

<p>메모에 포함할 문구로 공백만 입력했습니다. 어떻게 처리해야 하나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 공백을 제거한 값이 비어 있으면 등록을 막습니다.</p>
<p><strong>해설</strong> 빈 문자열을 포함 조건에 그대로 쓰면 모든 메모가 해당 조건에 맞습니다.</p>

</details>

<h3>03. 수정한 규칙과 수동 분류</h3>

<p>포스터를 ‘보관’으로 지정한 뒤 포스터 규칙의 카테고리를 ‘행사 자료’로 바꿨습니다. 적용 직후와 수동 분류 해제 후에는 무엇이 표시되나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 적용 직후에는 ‘보관’, 수동 분류 해제 후에는 ‘행사 자료’가 표시됩니다.</p>
<p><strong>해설</strong> 수동 분류를 우선하고, 해제한 뒤에는 수정된 규칙으로 자동 분류를 다시 계산합니다.</p>

</details>

<h3>04. 재실행 후 달라진 분류</h3>

<p>다시 실행했더니 규칙의 조건과 메모는 같은데 게시본이 ‘문서’로 표시됩니다. 무엇을 먼저 확인해야 하나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 저장 전과 불러온 뒤의 적용 순서를 비교합니다.</p>
<p><strong>해설</strong> 확장자 조건을 메모 조건보다 먼저 검사하면 결과가 달라질 수 있습니다.</p>

</details>

---

<p align="center"><a href="../04-File-Metadata/README.md">← 이전 학습자료</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
