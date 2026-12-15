<p align="center"><strong>학습자료 06</strong></p>
<h1 align="center">삭제한 분류의 연결 정리하기</h1>
<p align="center"><a href="../../Assignments/06-Festival-Category-Cleanup/README.md">과제 06</a></p>

---

<p>동아리에서 임시로 쓰던 ‘점검 대기’ 분류를 없애기로 했습니다. 담당자는 방송실 삼각대를 직접 ‘점검 대기’로 지정했습니다. 강당 삼각대는 ‘고정 나사 점검’ 메모가 자동 분류 규칙에 해당해 같은 분류에 들어갔습니다.</p>

<p>이번 예제에서는 메모에 <strong>‘점검’이 포함되면 ‘점검 대기’</strong>, 종류가 <strong>‘촬영’이면 ‘촬영 장비’</strong>, <strong>‘전기’이면 ‘전기 장비’</strong>로 분류합니다. 메모 규칙을 종류 규칙보다 먼저 검사합니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">장비</th><th align="left">‘점검 대기’에 들어간 이유</th><th align="left">삭제한 뒤</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td align="left">방송실 삼각대</td><td align="left">담당자가 직접 지정</td><td align="left">수동 지정이 해제되고 종류 규칙에 따라 <strong>촬영 장비</strong>로 분류</td></tr>
    <tr><td align="center"><code>E102</code></td><td align="left">강당 삼각대</td><td align="left">메모에 ‘점검’이 포함되어 자동 분류</td><td align="left">메모 규칙이 제거되고 종류 규칙에 따라 <strong>촬영 장비</strong>로 분류</td></tr>
    <tr><td align="center"><code>E103</code></td><td align="left">동아리실 연장선</td><td align="left">전기 장비 규칙으로 분류</td><td align="left"><strong>전기 장비</strong> 유지</td></tr>
  </tbody>
</table>

<h2 id="find-links">1. 삭제할 분류가 어디에 쓰이는지 찾기</h2>

<p><strong>분류 목록</strong>, <strong>장비별 수동 분류</strong>, <strong>자동 분류 규칙</strong>을 확인합니다. 화면에는 같은 ‘점검 대기’가 표시되지만, <code>E101</code>은 수동 지정 값에, <code>E102</code>는 자동 규칙의 결과에 연결되어 있습니다. 분류 목록에서 이름만 지우면 이 연결은 남습니다.</p>

<h2 id="remove-links">2. 해당 분류를 가리키는 값만 정리하기</h2>

<p>먼저 삭제할 분류가 목록에 있는지 확인합니다. 목록에 없거나 기본 분류인 ‘미분류’라면 기존 데이터를 그대로 둡니다. 삭제할 수 있는 분류라면 다음 순서로 처리합니다.</p>

<ol>
  <li>장비 기록을 하나씩 확인해 수동 분류가 ‘점검 대기’인 장비의 <strong>수동 분류 값만</strong> 비웁니다.</li>
  <li>자동 규칙을 앞에서부터 확인해 결과가 ‘점검 대기’인 규칙은 제외하고, <strong>나머지 규칙은 기존 순서대로</strong> 남깁니다.</li>
  <li>분류 목록에서 ‘점검 대기’를 제거합니다.</li>
</ol>

<p align="center">
  <picture>
    <img src="./images/category-cleanup-before-after.png" width="900" alt="점검 대기 분류를 삭제한 전후 비교. 분류 목록의 항목, E101의 수동 지정, E102의 메모 규칙은 정리되고 E102의 메모는 유지됩니다.">
  </picture>
</p>

<p>관리 번호, 장비명, 종류, 메모는 그대로 유지합니다.</p>

<h2 id="reclassify">3. 남은 규칙으로 다시 분류하기</h2>

<p>수동 분류가 남아 있는 장비는 그 값을 우선 표시합니다. 수동 분류가 비어 있으면 학습자료 05처럼 <strong>처음 일치하는 자동 규칙</strong>을 적용합니다. 적용할 규칙이 없으면 ‘미분류’로 표시합니다.</p>

<h2 id="check">확인 문제</h2>

<details>
<summary>01. <code>E102</code>의 분류가 ‘촬영 장비’로 바뀌어도 ‘고정 나사 점검’ 메모는 왜 남겨야 할까요?</summary>

<p><strong>정답 및 해설</strong><br>메모는 장비의 상태를 기록한 정보입니다. 삭제한 것은 ‘점검 대기’라는 분류와 그 연결이므로, 장비 상태를 기록한 메모는 보존합니다.</p>

</details>

<details>
<summary>02. ‘점검 대기’를 결과로 지정하는 규칙이 두 개라면 몇 개를 제거해야 할까요?</summary>

<p><strong>정답 및 해설</strong><br>두 개를 모두 제거합니다. 하나라도 남으면 삭제한 분류가 자동 분류 결과로 다시 표시될 수 있습니다.</p>

</details>

<details>
<summary>03. 남은 규칙의 순서까지 바꾸면 어떤 일이 생길 수 있을까요?</summary>

<p><strong>정답 및 해설</strong><br>두 개 이상의 조건에 해당하는 장비의 분류 결과가 달라질 수 있습니다. 처음 맞는 규칙을 적용하므로, 삭제 대상과 관계없는 규칙의 순서는 유지해야 합니다.</p>

</details>


---

<p align="center"><a href="../05-Automatic-Classification-Rules/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../README.md">학습자료 목록</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
