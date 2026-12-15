<p align="center"><strong>학습자료 05</strong></p>
<h1 align="center">자동 분류 규칙을 순서대로 적용하기</h1>
<p align="center"><a href="../../Assignments/05-File-Manager-Rules/README.md">과제 05</a></p>

---

<p><strong>학습자료 04</strong>에서는 강당 삼각대(<code>E102</code>)에 ‘고정 나사 점검’이라는 메모를 남겼습니다. 이 장비는 촬영 장비이면서 동시에 점검이 필요한 장비입니다. <strong>분류 결과</strong>를 하나만 표시해야 한다면, 어떤 조건부터 확인해야 할까요?</p>

<h2 id="rule-fields">1. 조건을 규칙으로 표현하기</h2>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="left">검사 조건</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="left">메모에 <code>점검</code>이 포함된 경우</td><td align="left">점검 대상</td></tr>
    <tr><td align="center">2</td><td align="left">종류가 <code>촬영</code>과 일치하는 경우</td><td align="left">촬영 장비</td></tr>
  </tbody>
</table>

<p>하나의 규칙에는 <strong>검사할 항목</strong>, <strong>비교 방법</strong>, <strong>비교할 값</strong>, 그리고 <strong>분류 결과</strong>가 들어갑니다. 메모에 특정 문구가 들어 있는지 확인할 때는 <code>in</code>을 사용하고, 종류가 같은 값인지 비교할 때는 <code>==</code>를 사용합니다.</p>

<h2 id="rule-order">2. 처음 일치한 규칙 적용하기</h2>

<ol>
  <li>기록 한 건을 가져와 리스트의 첫 번째 규칙부터 순서대로 검사합니다.</li>
  <li>조건에 맞는 규칙을 찾으면 해당 <strong>분류 결과</strong>를 반환하고 검사를 바로 종료합니다.</li>
  <li>마지막 규칙까지 검사했는데도 맞는 조건이 없다면 ‘미분류’로 처리합니다.</li>
</ol>

<p align="center">
  <picture>
    <img src="images/automatic-classification-rule-order.svg" width="100%" alt="자동 분류 규칙을 순서대로 검사하고 처음 일치한 규칙을 적용하는 과정">
  </picture>
</p>

<pre><code class="language-python">equipment = [
    {"id": "E101", "name": "삼각대", "kind": "촬영", "memo": ""},
    {"id": "E102", "name": "삼각대", "kind": "촬영", "memo": "고정 나사 점검"},
    {"id": "E103", "name": "연장선", "kind": "전기", "memo": ""},
]

rules = [
    {"field": "memo", "operator": "contains", "value": "점검", "category": "점검 대상"},
    {"field": "kind", "operator": "equals", "value": "촬영", "category": "촬영 장비"},
]


def classify_equipment(item, rules):
    for rule in rules:
        actual = item[rule["field"]]
        expected = rule["value"]

        if rule["operator"] == "contains":
            matches = expected in actual
        else:
            matches = actual == expected

        if matches:
            return rule["category"]

    return "미분류"


for item in equipment:
    print(item["id"], classify_equipment(item, rules))</code></pre>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">일치하는 규칙</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td align="left">2번</td><td align="left">촬영 장비</td></tr>
    <tr><td align="center"><code>E102</code></td><td align="left">1번, 2번</td><td align="left">점검 대상</td></tr>
    <tr><td align="center"><code>E103</code></td><td align="left">없음</td><td align="left">미분류</td></tr>
  </tbody>
</table>

<h2 id="precedence">3. 검사 순서 바꿔 보기</h2>

<p>예제의 규칙 두 개를 서로 바꾸고 다시 실행해 보세요. <code>E102</code>는 메모와 종류가 그대로인데도 ‘촬영 장비’로 바뀝니다. 두 조건에 모두 맞는 기록은 규칙의 순서에 따라 분류가 달라집니다.</p>

<p>‘미분류’를 반환하는 줄은 반복문 밖에 둡니다. 첫 번째 조건에 맞지 않았다고 해서 그 자리에서 ‘미분류’를 반환하면 뒤의 규칙을 검사할 수 없습니다.</p>

<h2 id="check">확인 문제</h2>

<h3>01. 두 조건에 모두 해당하는 장비</h3>

<p>표의 순서대로 검사했을 때 <code>E102</code>의 분류 결과는 무엇인가요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> ‘점검 대상’입니다.</p>
<p><strong>해설</strong> 두 규칙의 조건에 모두 맞지만, 1번 규칙에서 ‘점검 대상’을 반환하고 검사를 종료하므로 2번 규칙은 검사하지 않습니다.</p>

</details>

<h3>02. 처음에 조건이 맞지 않은 장비</h3>

<p><code>E101</code>은 메모가 비어 있습니다. 그래도 ‘촬영 장비’로 분류되는 이유는 무엇인가요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 1번 조건에 맞지 않아도 2번 조건을 계속 검사하기 때문입니다.</p>
<p><strong>해설</strong> ‘미분류’는 모든 규칙을 검사한 뒤에만 결정합니다.</p>

</details>

<h3>03. 모든 규칙에 맞지 않는 장비</h3>

<p>메모가 비어 있고 종류가 ‘전기’인 <code>E103</code>의 분류 결과는 무엇인가요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> ‘미분류’입니다.</p>
<p><strong>해설</strong> 메모에 ‘점검’이 없고 종류도 ‘촬영’이 아니므로 어느 규칙의 조건에도 맞지 않습니다.</p>

</details>

---

<p align="center"><a href="../04-File-Metadata/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../06-Category-Cleanup/README.md">다음 학습자료 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
