<p align="center"><strong>학습자료 06</strong></p>
<h1 align="center">삭제한 분류의 연결 정리하기</h1>
<p align="center"><a href="../../Assignments/06-Festival-Category-Cleanup/README.md">과제 06</a></p>

---

<h2 id="problem">문제 설명</h2>

<p>동아리에서는 임시로 사용하던 ‘점검 대기’ 분류를 삭제하기로 했습니다. 방송실 삼각대에는 이 분류가 직접 입력되어 있으며, 강당 삼각대는 메모에 ‘점검’이 포함되어 자동 분류 규칙에 따라 같은 분류로 표시됩니다.</p>

<h3>장비 목록</h3>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">장비</th><th align="left">종류</th><th align="left">메모</th><th align="left">직접 입력한 분류</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td>방송실 삼각대</td><td>촬영</td><td>없음</td><td>점검 대기</td></tr>
    <tr><td align="center"><code>E102</code></td><td>강당 삼각대</td><td>촬영</td><td>고정 나사 점검</td><td>없음</td></tr>
    <tr><td align="center"><code>E103</code></td><td>동아리실 연장선</td><td>전기</td><td>없음</td><td>없음</td></tr>
  </tbody>
</table>

<h3>분류 목록 및 자동 분류 규칙</h3>

<p>분류 목록은 ‘점검 대기’, ‘촬영 장비’, ‘전기 장비’, ‘미분류’로 구성합니다. 학습자료 05에서 사용한 규칙에 전기 장비에 관한 규칙을 추가합니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="left">조건</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td>메모에 ‘점검’이 포함된 경우</td><td>점검 대기</td></tr>
    <tr><td align="center">2</td><td>종류가 ‘촬영’과 일치하는 경우</td><td>촬영 장비</td></tr>
    <tr><td align="center">3</td><td>종류가 ‘전기’와 일치하는 경우</td><td>전기 장비</td></tr>
  </tbody>
</table>

<p>직접 입력한 분류가 있다면 그 값을 우선 적용하고, 없다면 자동 분류 규칙을 순서대로 검사합니다. 어느 규칙의 조건도 만족하지 않으면 ‘미분류’로 표시합니다. 표에서 ‘없음’으로 표시한 값은 코드에서 빈 문자열로 표현합니다.</p>

<p>이번 예제에서는 삭제할 분류명과 분류 목록, 장비 목록, 자동 분류 규칙 목록을 전달받아 삭제 대상 분류와 연결된 정보를 정리하는 <code>remove_category(category, categories, equipment, rules)</code> 함수를 구현해 보겠습니다.</p>

<h3>처리 조건</h3>

<ol>
  <li>삭제할 분류가 ‘미분류’이거나 분류 목록에 없다면 아무 데이터도 변경하지 않습니다.</li>
  <li>직접 입력한 분류가 삭제 대상과 일치하면 해당 값만 빈 문자열로 바꿉니다.</li>
  <li>분류 결과가 삭제 대상과 일치하는 자동 분류 규칙을 모두 제거합니다. 남은 규칙의 순서는 유지합니다.</li>
  <li>분류 목록에서 삭제할 항목을 제거합니다. 관리 번호, 장비명, 종류, 메모는 유지합니다.</li>
  <li>함수 호출이 끝난 뒤에도 변경 사항이 유지되도록 전달받은 데이터를 직접 수정합니다.</li>
</ol>

<h3>예상 결과</h3>

<p>‘점검 대기’를 삭제한 뒤 남은 규칙을 이용하여 다시 분류하면 다음과 같은 결과가 나타납니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">삭제 전 분류 및 근거</th><th align="left">삭제 후 분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td>점검 대기 · 직접 입력</td><td>촬영 장비</td></tr>
    <tr><td align="center"><code>E102</code></td><td>점검 대기 · 메모 규칙</td><td>촬영 장비</td></tr>
    <tr><td align="center"><code>E103</code></td><td>전기 장비 · 종류 규칙</td><td>전기 장비</td></tr>
  </tbody>
</table>

<h2 id="find-links">1. 삭제할 분류가 어디에 쓰이는지 찾기</h2>

<p>화면에서 <code>E101</code>과 <code>E102</code>는 모두 ‘점검 대기’로 표시됩니다. 하지만 <code>E101</code>에는 담당자가 분류를 직접 입력했고, <code>E102</code>에는 메모를 검사하는 자동 분류 규칙이 적용되었습니다.</p>

<p>분류 목록에서 ‘점검 대기’라는 이름만 지우면 직접 입력한 분류와 자동 분류 규칙에는 여전히 해당 이름이 남습니다. 따라서 분류를 삭제하려면 분류 목록, 장비별로 직접 입력한 분류, 자동 분류 규칙을 함께 살펴야 합니다.</p>

<h2 id="remove-links">2. 해결 방법 설계하기</h2>

<p>먼저 어떤 정보를 변경하고 어떤 정보를 그대로 유지할지 결정합니다. 장비 기록을 삭제하는 것이 아니라 분류와의 연결만 정리하는 작업이므로, 관리 번호와 장비명, 종류, 메모는 수정하지 않습니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">관리할 데이터</th><th align="left">변경할 정보</th><th align="left">유지할 정보</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">장비 기록<br><code>equipment</code></td><td align="left">삭제 대상과 일치하는 직접 입력한 분류(<code>manual_category</code>)</td><td align="left">관리 번호, 장비명, 종류, 메모, 그 밖의 직접 입력 값</td></tr>
    <tr><td align="center">자동 분류 규칙<br><code>rules</code></td><td align="left">분류 결과(<code>category</code>)가 삭제 대상과 일치하는 규칙</td><td align="left">나머지 규칙과 기존 순서</td></tr>
    <tr><td align="center">분류 목록<br><code>categories</code></td><td align="left">삭제할 분류 항목</td><td align="left">나머지 분류 항목과 ‘미분류’</td></tr>
  </tbody>
</table>

<p align="center">
  <picture>
    <img src="./images/category-cleanup-before-after.svg" width="100%" alt="점검 대기 분류 삭제 전후 비교. 분류 목록의 항목, E101에 직접 입력한 분류, E102에 적용되던 자동 분류 규칙만 정리하며 메모는 유지합니다.">
  </picture>
</p>

<p>삭제할 수 없는 항목을 수정하지 않도록 먼저 분류의 존재 여부를 확인합니다. 삭제할 수 있는 분류라면 연결된 정보를 정리한 뒤 목록에서 해당 항목을 제거하고, 남은 규칙으로 분류 결과를 다시 계산합니다.</p>

<ol>
  <li><strong>삭제 가능 여부 확인</strong> — 목록에 없는 분류이거나 ‘미분류’라면 아무 데이터도 변경하지 않습니다.</li>
  <li><strong>직접 입력한 분류 정리</strong> — 삭제할 분류와 일치하는 값만 빈 문자열로 바꿉니다.</li>
  <li><strong>자동 분류 규칙 정리</strong> — 삭제할 분류를 결과로 하는 규칙을 모두 제거하고 나머지 순서를 유지합니다.</li>
  <li><strong>분류 목록 정리</strong> — 목록에서 해당 분류 항목을 삭제합니다.</li>
  <li><strong>분류 결과 재계산</strong> — 남아 있는 직접 입력 값과 자동 분류 규칙을 적용합니다.</li>
</ol>

<p>이 중 1~4단계는 데이터를 변경하는 <code>remove_category()</code> 함수로 구현합니다. 5단계는 기존 분류 함수인 <code>classify_equipment()</code>를 다시 호출하여 처리합니다. 삭제와 분류 결과 계산을 구분하면 동일한 분류 함수를 삭제 전후에 모두 사용할 수 있습니다.</p>

<h2 id="key-code">3. 단계별로 구현하기</h2>

<p>앞에서 설계한 순서에 따라 코드를 작성합니다. <code>remove_category()</code>는 삭제할 분류명과 세 가지 데이터를 매개변수로 전달받습니다. STEP 1~4의 코드는 하나의 함수로 이어지며, 전체 실행 코드는 4절에서 확인할 수 있습니다.</p>

<h3>STEP 1. 삭제 가능 여부 확인하기</h3>

<p>‘미분류’는 직접 입력한 분류가 없고 어느 자동 분류 규칙의 조건도 만족하지 않을 때 표시하는 기본 결과입니다. 이 항목이나 분류 목록에 존재하지 않는 항목은 삭제하지 않도록 합니다.</p>

```python
def remove_category(category, categories, equipment, rules):
    if category == "미분류" or category not in categories:
        return
```

<p>두 조건 중 하나라도 참이면 <code>return</code>으로 함수를 바로 종료합니다. 이 검사를 데이터 변경보다 먼저 수행해야 삭제할 수 없는 분류명을 전달했을 때 기존 기록과 규칙이 그대로 유지됩니다.</p>

<h3>STEP 2. 직접 입력한 분류 정리하기</h3>

<p>삭제할 수 있는 항목이라면 장비 기록을 하나씩 확인합니다. <code>manual_category</code>의 값이 삭제할 분류명과 일치할 때만 해당 값을 비웁니다.</p>

```python
    for item in equipment:
        if item["manual_category"] == category:
            item["manual_category"] = ""
```

<p><code>equipment</code>의 각 항목은 장비 정보를 담은 딕셔너리입니다. 반복문에서 딕셔너리의 특정 값을 변경하면 원래 장비 기록에 반영되므로, 다른 항목까지 수정할 필요가 없습니다.</p>

<p>빈 문자열은 직접 입력한 분류가 없다는 뜻입니다. ‘미분류’를 직접 입력하면 그 값이 우선 적용되어 자동 분류 규칙을 검사하지 않으므로, 해제할 때는 빈 문자열을 사용합니다.</p>

<h3>STEP 3. 자동 분류 규칙 정리하기</h3>

<p>직접 입력한 분류를 정리했더라도 자동 분류 규칙이 남아 있다면 삭제할 분류가 다시 표시될 수 있습니다. 따라서 규칙의 조건이 아니라 <strong>분류 결과</strong>를 확인하여 삭제할 분류와 일치하는 규칙을 제외합니다.</p>

```python
    remaining_rules = []
    for rule in rules:
        if rule["category"] != category:
            remaining_rules.append(rule)

    rules[:] = remaining_rules
```

<p>삭제 대상이 아닌 규칙만 앞에서부터 새 리스트에 담으면 삭제할 규칙이 여러 개 있어도 모두 제외할 수 있고, 나머지 규칙의 순서도 유지됩니다. 반복문에서 순회 중인 리스트의 항목을 직접 삭제하면 다음 항목이 앞으로 이동하여 일부 규칙을 검사하지 못할 수 있습니다.</p>

<p>새 리스트에 남길 규칙을 모은 뒤에는 기존 <code>rules</code> 리스트의 내용을 교체해야 합니다. <code>[:]</code>는 리스트의 전체 범위를 나타내며, 이 범위에 다른 리스트를 대입하는 방법을 슬라이싱 대입이라고 합니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">작성 방법</th><th align="left">함수 내부에서 일어나는 일</th><th align="center">호출한 쪽의 리스트</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>rules = remaining_rules</code></td><td align="left">매개변수 <code>rules</code>가 새 리스트를 가리킴</td><td align="center">변경되지 않음</td></tr>
    <tr><td align="center"><code>rules[:] = remaining_rules</code></td><td align="left">기존 리스트의 내용을 교체함</td><td align="center">변경됨</td></tr>
  </tbody>
</table>

<p>이번 함수는 변경된 규칙을 별도로 반환하지 않고 전달받은 리스트를 수정하는 방식이므로 <code>rules[:] = remaining_rules</code>를 사용합니다.</p>

<h3>STEP 4. 분류 목록에서 항목 삭제하기</h3>

<p>장비 기록과 자동 분류 규칙의 연결을 모두 정리했으므로 이제 분류 목록에서 해당 항목을 제거합니다.</p>

```python
    categories.remove(category)
```

<p><code>remove()</code>는 리스트에서 지정한 값과 일치하는 첫 번째 항목을 삭제하는 메서드입니다. 존재하지 않는 값을 전달하면 오류가 발생하지만, STEP 1에서 분류의 존재 여부를 확인했습니다. 이 예제에서는 분류명이 중복되지 않는다고 가정합니다.</p>

<h3 id="reclassify">STEP 5. 남은 규칙으로 다시 분류하기</h3>

<p>분류 삭제가 끝나면 각 장비의 분류 결과를 다시 계산합니다. Week 11의 <a href="../../../../Lecture/Week-11/Category_Integration.md">Category Integration (LAB 11.2)</a>에서 직접 입력한 분류를 해제하고 남은 규칙을 적용했던 것과 같은 원리입니다.</p>

```python
def classify_equipment(item, rules):
    if item["manual_category"]:
        return item["manual_category"]
```

<p><code>classify_equipment()</code>의 첫 부분에서 직접 입력한 분류가 있는지 검사합니다. 값이 비어 있다면 학습자료 05에서 배운 것처럼 자동 분류 규칙을 순서대로 검사하고 조건을 만족하는 첫 번째 규칙의 분류 결과를 반환합니다. 어느 규칙의 조건도 만족하지 않으면 ‘미분류’를 반환합니다.</p>

<p>분류 결과를 장비 기록에 새로 입력하는 것이 아니라, 정리된 데이터를 이용해 다시 계산하는 방식입니다. 이제 앞에서 작성한 삭제 함수에 분류 함수와 출력 함수를 연결하여 삭제 전후를 비교해 봅니다.</p>

<h2 id="example-code">4. 전체 예제 코드</h2>

<p>아래 코드를 <code>category_cleanup.py</code>로 저장하고 실행해 보세요. 장비 정보, 분류 목록, 자동 분류 규칙과 단계별로 작성한 함수가 모두 포함되어 있어 별도의 파일 없이 실행할 수 있습니다.</p>

```python
equipment = [
    {
        "id": "E101", "name": "방송실 삼각대", "kind": "촬영",
        "memo": "", "manual_category": "점검 대기",
    },
    {
        "id": "E102", "name": "강당 삼각대", "kind": "촬영",
        "memo": "고정 나사 점검", "manual_category": "",
    },
    {
        "id": "E103", "name": "동아리실 연장선", "kind": "전기",
        "memo": "", "manual_category": "",
    },
]

categories = ["점검 대기", "촬영 장비", "전기 장비", "미분류"]

rules = [
    {"field": "memo", "operator": "contains", "value": "점검", "category": "점검 대기"},
    {"field": "kind", "operator": "equals", "value": "촬영", "category": "촬영 장비"},
    {"field": "kind", "operator": "equals", "value": "전기", "category": "전기 장비"},
]


def classify_equipment(item, rules):
    if item["manual_category"]:
        return item["manual_category"]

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


def remove_category(category, categories, equipment, rules):
    if category == "미분류" or category not in categories:
        return

    for item in equipment:
        if item["manual_category"] == category:
            item["manual_category"] = ""

    remaining_rules = []
    for rule in rules:
        if rule["category"] != category:
            remaining_rules.append(rule)

    rules[:] = remaining_rules
    categories.remove(category)


def show_equipment(title, equipment, rules):
    print(title)
    for item in equipment:
        print(item["id"], classify_equipment(item, rules))


show_equipment("[삭제 전]", equipment, rules)
remove_category("점검 대기", categories, equipment, rules)
show_equipment("[삭제 후]", equipment, rules)

print("분류 목록:", categories)
print("남은 규칙:")
for rule in rules:
    print(rule["category"])

for item in equipment:
    if item["id"] == "E102":
        print("E102 메모:", item["memo"])
```

<h2 id="example-result">5. 실행 결과 확인하기</h2>

```text
[삭제 전]
E101 점검 대기
E102 점검 대기
E103 전기 장비
[삭제 후]
E101 촬영 장비
E102 촬영 장비
E103 전기 장비
분류 목록: ['촬영 장비', '전기 장비', '미분류']
남은 규칙:
촬영 장비
전기 장비
E102 메모: 고정 나사 점검
```

<p><code>E101</code>은 직접 입력한 분류가 해제되고, <code>E102</code>는 기존에 적용되던 규칙이 제거되어 두 장비 모두 종류 규칙에 따라 ‘촬영 장비’로 표시됩니다. <code>E103</code>은 삭제 대상과 연결되어 있지 않으므로 기존 분류를 유지합니다.</p>

<p>분류 결과뿐 아니라 분류 목록에서 ‘점검 대기’가 제거되었는지, 남은 규칙의 순서와 <code>E102</code>의 메모가 유지되는지 확인합니다. 삭제 함수에 ‘미분류’ 또는 목록에 없는 분류명을 전달하여 실행했을 때는 어떤 데이터도 변경되지 않아야 합니다.</p>

<h2 id="check">확인 문제</h2>

<details>
<summary>01. <code>E102</code>의 분류가 ‘촬영 장비’로 바뀌어도 ‘고정 나사 점검’ 메모는 왜 남겨야 할까요?</summary>

<p><strong>정답 및 해설</strong><br>메모는 장비의 상태를 기록한 정보입니다. 삭제한 것은 ‘점검 대기’라는 분류와 이를 가리키는 값 및 규칙입니다. 장비 상태를 기록한 메모는 그대로 유지해야 합니다.</p>

</details>

<details>
<summary>02. 분류 결과가 ‘점검 대기’인 규칙이 두 개라면 몇 개를 제거해야 할까요?</summary>

<p><strong>정답 및 해설</strong><br>두 개를 모두 제거합니다. 하나라도 남으면 삭제한 분류가 자동 분류 결과로 다시 표시될 수 있습니다.</p>

</details>

<details>
<summary>03. 남은 규칙의 순서까지 바꾸면 어떤 일이 생길 수 있을까요?</summary>

<p><strong>정답 및 해설</strong><br>두 개 이상의 규칙의 조건을 만족하는 장비의 분류 결과가 달라질 수 있습니다. 조건을 만족하는 첫 번째 규칙을 적용하므로 삭제 대상과 관계없는 규칙의 순서는 그대로 유지해야 합니다.</p>

</details>

<details>
<summary>04. 함수 안에서 <code>rules[:] = remaining_rules</code> 대신 <code>rules = remaining_rules</code>를 사용하면 어떤 문제가 생길까요?</summary>

<p><strong>정답 및 해설</strong><br>함수 내부의 매개변수만 새 리스트를 가리키고, 호출한 쪽의 원래 리스트에는 삭제할 규칙이 그대로 남습니다. 기존 리스트의 내용을 바꾸려면 <code>rules[:]</code>에 남길 규칙을 대입해야 합니다.</p>

</details>

---

<p align="center"><a href="../05-Automatic-Classification-Rules/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../README.md">학습자료 목록</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
