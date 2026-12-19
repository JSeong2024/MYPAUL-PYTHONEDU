<p align="center"><strong>학습자료 05</strong></p>
<h1 align="center">자동 분류 규칙을 순서대로 적용하기</h1>
<p align="center"><a href="../../Assignments/05-File-Manager-Rules/README.md">과제 05</a></p>

---

<h2 id="problem">문제 설명</h2>

<p>학습자료 04에서는 관리 번호로 장비를 구분하고 메모를 작성했습니다. 동아리에서는 이제 장비의 종류뿐 아니라 메모도 기준으로 삼아 자동으로 분류하려고 합니다.</p>

<p>강당 삼각대(<code>E102</code>)는 종류가 ‘촬영’이지만, 메모에는 ‘고정 나사 점검’이 기록되어 있습니다. 점검이 필요한 장비를 먼저 구분하기 위해 메모에 관한 규칙을 종류에 관한 규칙보다 먼저 적용합니다.</p>

<h3>장비 목록</h3>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">장비</th><th align="left">종류</th><th align="left">메모</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td>방송실 삼각대</td><td>촬영</td><td>없음</td></tr>
    <tr><td align="center"><code>E102</code></td><td>강당 삼각대</td><td>촬영</td><td>고정 나사 점검</td></tr>
    <tr><td align="center"><code>E103</code></td><td>동아리실 연장선</td><td>전기</td><td>없음</td></tr>
  </tbody>
</table>

<h3>자동 분류 규칙</h3>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="left">조건</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td>메모에 ‘점검’이 포함된 경우</td><td>점검 대기</td></tr>
    <tr><td align="center">2</td><td>종류가 ‘촬영’과 일치하는 경우</td><td>촬영 장비</td></tr>
  </tbody>
</table>

<p>이번 예제에서는 장비 한 건과 자동 분류 규칙 목록을 전달받아 분류 결과를 반환하는 <code>classify_equipment(item, rules)</code> 함수를 구현해 보겠습니다.</p>

<h3>처리 조건</h3>

<ol>
  <li>첫 번째 규칙부터 순서대로 조건을 검사합니다.</li>
  <li>조건을 만족하는 첫 번째 규칙의 분류 결과를 반환합니다.</li>
  <li>어느 규칙의 조건도 만족하지 않으면 ‘미분류’를 반환합니다.</li>
</ol>

<p>이번 예제에서는 위의 두 규칙만 사용하며, 직접 입력한 분류는 고려하지 않습니다. 표에서 ‘없음’으로 표시한 메모는 코드에서 빈 문자열로 표현합니다.</p>

<h3>예상 결과</h3>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td>촬영 장비</td></tr>
    <tr><td align="center"><code>E102</code></td><td>점검 대기</td></tr>
    <tr><td align="center"><code>E103</code></td><td>미분류</td></tr>
  </tbody>
</table>

<h2 id="rule-fields">1. 자동 분류 규칙 이해하기</h2>

<p>먼저 분류 조건을 어떻게 코드로 표현할지 살펴봅니다. 규칙마다 검사할 항목과 비교 방법이 다르므로 이러한 정보를 딕셔너리에 담습니다.</p>

```python
{
    "field": "memo",
    "operator": "contains",
    "value": "점검",
    "category": "점검 대기"
}
```

<table align="center">
  <thead>
    <tr><th align="center">키</th><th align="left">역할</th><th align="left">예시</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>field</code></td><td>검사할 항목</td><td><code>"memo"</code></td></tr>
    <tr><td align="center"><code>operator</code></td><td>비교 방법</td><td><code>"contains"</code> (포함 여부)</td></tr>
    <tr><td align="center"><code>value</code></td><td>비교할 값</td><td><code>"점검"</code></td></tr>
    <tr><td align="center"><code>category</code></td><td>조건을 만족할 때 반환할 분류</td><td><code>"점검 대기"</code></td></tr>
  </tbody>
</table>

<p>규칙을 딕셔너리로 관리하면 분류 함수를 수정하지 않고도 검사 조건을 변경할 수 있습니다. 여러 규칙을 리스트에 저장하면 항목의 순서대로 검사할 수도 있습니다.</p>

<h2 id="rule-order">2. 해결 방법 설계하기</h2>

<p><code>classify_equipment()</code>는 장비 정보가 담긴 딕셔너리 한 개(<code>item</code>)와 규칙 리스트(<code>rules</code>)를 전달받아 분류명 하나를 반환하는 함수입니다. 장비 정보나 규칙 목록은 변경하지 않습니다.</p>

<p>한 장비가 여러 규칙의 조건을 만족하더라도 분류 결과는 하나만 반환해야 합니다. 따라서 각 규칙의 조건을 검사한 뒤, 만족하는 조건을 찾으면 즉시 검사를 종료하도록 설계합니다.</p>

<ol>
  <li>규칙 리스트의 첫 번째 항목부터 하나씩 가져옵니다.</li>
  <li>규칙에 지정된 장비의 항목과 비교할 값을 가져옵니다.</li>
  <li>비교 방법에 따라 조건을 검사합니다.</li>
  <li>조건을 만족하면 해당 분류를 반환합니다. 만족하지 않으면 다음 규칙을 검사합니다.</li>
  <li>모든 규칙을 검사했는데도 반환한 분류가 없다면 ‘미분류’를 반환합니다.</li>
</ol>

<p align="center">
  <picture>
    <img src="images/automatic-classification-rule-order.svg" width="100%" alt="자동 분류 규칙을 순서대로 검사하고 조건을 만족하는 첫 번째 규칙을 적용하는 과정">
  </picture>
</p>

<p>이렇게 검사 순서와 종료 조건을 정했다면, 각 과정을 하나의 함수로 구현할 수 있습니다.</p>

<h2 id="key-code">3. 단계별로 구현하기</h2>

<p>STEP 1~5의 코드는 <code>classify_equipment()</code> 함수의 일부이며, 순서대로 연결하면 하나의 함수가 완성됩니다.</p>

<h3>STEP 1. 규칙을 순서대로 가져오기</h3>

```python
def classify_equipment(item, rules):
    for rule in rules:
```

<p>리스트를 반복문으로 순회하면 저장된 순서대로 규칙을 검사할 수 있습니다. 규칙의 개수가 바뀌어도 반복문의 구조는 그대로 사용할 수 있습니다.</p>

<h3>STEP 2. 검사할 값 가져오기</h3>

<p>규칙을 하나 가져왔다면 어떤 장비 정보를 검사해야 하는지 확인합니다.</p>

```python
        actual = item[rule["field"]]
        expected = rule["value"]
```

<p><code>actual</code>은 장비에 기록된 값이고, <code>expected</code>는 규칙에 지정된 비교할 값입니다. 예를 들어 <code>rule["field"]</code>가 <code>"memo"</code>이면 <code>item[rule["field"]]</code>는 <code>item["memo"]</code>와 같습니다. 검사할 항목의 이름을 규칙에서 가져오므로 메모나 종류 등 서로 다른 항목을 같은 코드로 검사할 수 있습니다.</p>

<h3>STEP 3. 비교 방법에 따라 조건 검사하기</h3>

<p>두 값을 가져왔으므로 이번에는 규칙에 지정된 비교 방법에 따라 조건을 검사합니다.</p>

```python
        if rule["operator"] == "contains":
            matches = expected in actual
        else:
            matches = actual == expected
```

<table align="center">
  <thead>
    <tr><th align="center">비교 방법</th><th align="center">연산자</th><th align="left">검사 내용</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>contains</code></td><td align="center"><code>in</code></td><td>특정 문구가 포함되어 있는지 확인</td></tr>
    <tr><td align="center"><code>equals</code></td><td align="center"><code>==</code></td><td>두 값이 일치하는지 확인</td></tr>
  </tbody>
</table>

<p>이 예제에서 비교 방법은 <code>contains</code>와 <code>equals</code> 중 하나라고 가정합니다. 따라서 <code>contains</code>가 아닌 경우에는 <code>else</code>에서 일치 여부를 검사합니다. 검사 결과인 <code>True</code> 또는 <code>False</code>는 <code>matches</code>에 저장합니다.</p>

<h3>STEP 4. 조건을 만족하는 첫 번째 규칙 적용하기</h3>

```python
        if matches:
            return rule["category"]
```

<p><code>matches</code>가 참이면 규칙에 지정된 분류 결과를 반환합니다. <code>return</code>은 값을 반환하면서 함수의 실행을 종료하므로 뒤의 규칙은 검사하지 않습니다. 거짓이면 반복문이 다음 규칙을 검사합니다.</p>

<h3>STEP 5. 어느 조건도 만족하지 않는 경우 처리하기</h3>

```python
    return "미분류"
```

<p>모든 규칙을 검사하고도 분류 결과를 반환하지 못했다면 ‘미분류’를 반환합니다. 이 줄은 반드시 반복문 밖에 작성해야 합니다. 반복문 안에 작성하면 첫 번째 규칙의 조건을 만족하지 않았을 때 다음 규칙을 검사하지 못할 수 있습니다.</p>

<h2 id="example-code">4. 전체 예제 코드</h2>

<p>앞에서 작성한 함수에 장비 목록과 자동 분류 규칙을 연결합니다. 아래 코드를 <code>classify_equipment.py</code>로 저장하고 실행해 보세요.</p>

```python
equipment = [
    {"id": "E101", "name": "삼각대", "kind": "촬영", "memo": ""},
    {"id": "E102", "name": "삼각대", "kind": "촬영", "memo": "고정 나사 점검"},
    {"id": "E103", "name": "연장선", "kind": "전기", "memo": ""},
]

rules = [
    {"field": "memo", "operator": "contains", "value": "점검", "category": "점검 대기"},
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
    print(item["id"], classify_equipment(item, rules))
```

<h2 id="example-result">5. 실행 결과 확인하기</h2>

```text
E101 촬영 장비
E102 점검 대기
E103 미분류
```

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="center">조건을 만족하는 규칙</th><th align="center">적용된 규칙</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td align="center">2번</td><td align="center">2번</td><td>촬영 장비</td></tr>
    <tr><td align="center"><code>E102</code></td><td align="center">1번, 2번</td><td align="center">1번</td><td>점검 대기</td></tr>
    <tr><td align="center"><code>E103</code></td><td align="center">없음</td><td align="center">없음</td><td>미분류</td></tr>
  </tbody>
</table>

<p><code>E102</code>는 두 규칙의 조건을 모두 만족하지만 첫 번째 규칙에서 분류 결과를 반환하므로 두 번째 규칙은 실제로 검사하지 않습니다. <code>E103</code>은 이번 예제에서 전기 장비에 관한 규칙을 정의하지 않았으므로 ‘미분류’로 표시됩니다.</p>

<h2 id="precedence">6. 규칙의 순서 바꿔 보기</h2>

<p>예제에서 <code>rules</code> 리스트의 두 규칙의 위치를 서로 바꾼 뒤 다시 실행해 보세요. 장비의 메모와 종류는 그대로인데도 <code>E102</code>의 분류 결과가 ‘촬영 장비’로 바뀝니다.</p>

```python
rules = [
    {"field": "kind", "operator": "equals", "value": "촬영", "category": "촬영 장비"},
    {"field": "memo", "operator": "contains", "value": "점검", "category": "점검 대기"},
]
```

<p>이처럼 여러 조건을 만족하는 장비는 규칙의 적용 순서에 따라 분류 결과가 달라질 수 있습니다. 실습을 마치면 규칙을 처음 순서로 되돌려 두세요.</p>

<h2 id="check">확인 문제</h2>

<h3>01. 두 규칙의 조건을 모두 만족하는 장비</h3>

<p>처음 제시한 규칙 순서대로 검사했을 때 <code>E102</code>의 분류 결과는 무엇인가요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> ‘점검 대기’입니다.</p>
<p><strong>해설</strong> 두 규칙의 조건을 모두 만족하지만, 1번 규칙에서 ‘점검 대기’을 반환하고 검사를 종료하므로 2번 규칙은 검사하지 않습니다.</p>

</details>

<h3>02. 첫 번째 규칙의 조건을 만족하지 않는 장비</h3>

<p><code>E101</code>은 메모가 비어 있습니다. 그래도 ‘촬영 장비’로 분류되는 이유는 무엇인가요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 첫 번째 규칙의 조건을 만족하지 않아도 두 번째 규칙을 계속 검사하기 때문입니다.</p>
<p><strong>해설</strong> ‘미분류’는 모든 규칙을 검사한 뒤에만 결정합니다.</p>

</details>

<h3>03. 어느 규칙의 조건도 만족하지 않는 장비</h3>

<p>메모가 비어 있고 종류가 ‘전기’인 <code>E103</code>의 분류 결과는 무엇인가요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> ‘미분류’입니다.</p>
<p><strong>해설</strong> 메모에 ‘점검’이 없고 종류도 ‘촬영’이 아니므로 어느 규칙의 조건도 만족하지 않습니다.</p>

</details>

<h3>04. 검사할 항목 가져오기</h3>

<p><code>rule["field"]</code>의 값이 <code>"memo"</code>라면 <code>item[rule["field"]]</code>는 어떤 값을 가져오나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 해당 장비의 메모 값입니다.</p>
<p><strong>해설</strong> <code>rule["field"]</code>가 <code>"memo"</code>이므로 <code>item["memo"]</code>와 같은 의미입니다.</p>

</details>

---

<p align="center"><a href="../04-File-Metadata/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../06-Category-Cleanup/README.md">다음 학습자료 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
