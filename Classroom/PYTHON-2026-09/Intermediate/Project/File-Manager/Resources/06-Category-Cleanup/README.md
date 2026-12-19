<p align="center"><strong>학습자료 06</strong></p>
<h1 align="center">삭제한 분류의 연결 정리하기</h1>
<p align="center"><a href="../../Assignments/06-Festival-Category-Cleanup/README.md">과제 06</a></p>

---

<p>동아리에서 임시로 쓰던 ‘점검 대기’ 분류를 없애기로 했습니다. 담당자는 방송실 삼각대의 분류에 ‘점검 대기’를 직접 입력했습니다. 강당 삼각대는 메모에 ‘점검’이 포함되어 자동 분류 규칙에 따라 같은 분류로 표시됩니다.</p>

<p>이번 예제에서는 메모에 <strong>‘점검’이 포함되면 ‘점검 대기’</strong>, 종류가 <strong>‘촬영’이면 ‘촬영 장비’</strong>, <strong>‘전기’이면 ‘전기 장비’</strong>로 분류합니다. 메모 규칙을 종류 규칙보다 먼저 검사합니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">장비</th><th align="left">삭제 전 분류 근거</th><th align="left">삭제 후 분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td align="left">방송실 삼각대</td><td align="left">‘점검 대기’를 직접 입력</td><td align="left">직접 입력한 분류를 지우고 종류 규칙에 따라 <strong>촬영 장비</strong>로 분류</td></tr>
    <tr><td align="center"><code>E102</code></td><td align="left">강당 삼각대</td><td align="left">메모에 ‘점검’이 포함되어 자동 분류</td><td align="left">‘점검 대기’를 결과로 하는 규칙을 제거하고 종류 규칙에 따라 <strong>촬영 장비</strong>로 분류</td></tr>
    <tr><td align="center"><code>E103</code></td><td align="left">동아리실 연장선</td><td align="left">전기 장비 규칙으로 분류</td><td align="left"><strong>전기 장비</strong> 유지</td></tr>
  </tbody>
</table>

<h2 id="find-links">1. 삭제할 분류가 어디에 쓰이는지 찾기</h2>

<p>분류를 삭제하기 전에 <strong>분류 목록</strong>, <strong>장비별로 직접 입력한 분류</strong>, <strong>자동 분류 규칙</strong>을 확인해야 합니다. 화면에는 두 장비 모두 ‘점검 대기’로 표시되지만, <code>E101</code>은 담당자가 직접 입력한 분류이고 <code>E102</code>는 자동 분류 규칙을 적용한 결과입니다. 분류 목록에서 이름만 지우면 장비에 입력된 값과 자동 분류 규칙은 그대로 남습니다.</p>

<h2 id="remove-links">2. 해당 분류를 가리키는 값만 정리하기</h2>

<p>먼저 삭제할 분류가 목록에 있는지 확인합니다. 목록에 없는 분류이거나 ‘미분류’라면 기존 기록과 규칙을 그대로 둡니다. 삭제할 수 있는 분류라면 다음 순서로 처리합니다.</p>

<ol>
  <li>장비 기록을 하나씩 확인하고, 직접 입력한 분류가 ‘점검 대기’라면 <strong>그 값만</strong> 빈 문자열로 바꿉니다.</li>
  <li>자동 분류 규칙을 순서대로 확인하고, 분류 결과가 ‘점검 대기’인 규칙만 제거합니다. <strong>나머지 규칙의 순서는 그대로 유지합니다.</strong></li>
  <li>분류 목록에서 ‘점검 대기’를 제거합니다.</li>
</ol>

<p align="center">
  <picture>
    <img src="./images/category-cleanup-before-after.svg" width="100%" alt="점검 대기 분류 삭제 전후 비교. 분류 목록의 항목, E101에 직접 입력한 분류, E102에 적용되던 자동 분류 규칙만 정리하며 메모는 유지합니다.">
  </picture>
</p>

<p>관리 번호, 장비명, 종류, 메모는 그대로 유지합니다.</p>

<h2 id="reclassify">3. 남은 규칙으로 다시 분류하기</h2>

<p>직접 입력한 분류가 있다면 그 값을 우선 표시합니다. 따로 입력한 분류가 없다면 학습자료 05에서처럼 자동 분류 규칙을 순서대로 검사하고 <strong>처음 일치한 규칙</strong>을 적용합니다. 어느 규칙의 조건에도 맞지 않으면 ‘미분류’로 표시합니다.</p>

<p>Week 11의 <a href="../../../../Lecture/Week-11/Category_Integration.md">Category Integration (LAB 11.2)</a>에서는 직접 입력한 분류를 해제한 뒤 화면을 갱신하여 자동 분류를 다시 적용했습니다. 이번 예제에서는 분류 항목 자체를 삭제한 뒤에도 같은 방식으로 남은 규칙을 적용합니다.</p>

<h3>전체 예제 코드</h3>

<p>아래 코드를 <code>category_cleanup.py</code>로 저장하고 실행해 보세요. 장비 정보와 분류 목록, 자동 분류 규칙이 모두 포함되어 있어 별도의 파일 없이 실행할 수 있습니다.</p>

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

<p><strong>실행 결과</strong></p>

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

<p><code>E101</code>은 직접 입력한 분류를 해제했기 때문에, <code>E102</code>는 기존에 적용되던 규칙이 제거되었기 때문에 ‘촬영 장비’로 표시됩니다. 두 장비의 분류 결과는 같지만, 정리해야 할 정보는 서로 다릅니다.</p>

<h2 id="key-code">4. 핵심 코드 이해하기</h2>

<h3>삭제할 수 있는 분류인지 먼저 확인하기</h3>

```python
if category == "미분류" or category not in categories:
    return
```

<p>‘미분류’는 어느 자동 분류 규칙에도 일치하지 않을 때 사용하는 기본 항목입니다. 이 항목이나 목록에 없는 분류명을 전달받으면 <code>return</code>으로 함수를 바로 종료합니다. 확인하는 코드를 데이터 변경보다 앞에 두어야 삭제할 수 없는 분류명을 전달했을 때 기존 기록과 규칙이 모두 유지됩니다.</p>

<p><code>categories.remove(category)</code>는 목록에서 일치하는 항목을 제거하는 메서드입니다. 목록에 없는 값을 전달하면 오류가 발생하므로 위 조건에서 존재 여부를 먼저 확인합니다.</p>

<h3>직접 입력한 분류만 변경하기</h3>

```python
for item in equipment:
    if item["manual_category"] == category:
        item["manual_category"] = ""
```

<p><code>equipment</code>의 각 항목은 장비 정보를 담은 딕셔너리입니다. 반복문에서 해당 딕셔너리의 값을 수정하면 원래 장비 기록에도 변경 사항이 반영됩니다.</p>

<p>분류명이 일치하는 장비의 <code>manual_category</code>만 빈 문자열로 바꿉니다. 빈 문자열은 직접 입력한 분류가 없다는 뜻이므로 <code>classify_equipment()</code>는 자동 분류 규칙을 검사합니다. '미분류'를 직접 입력하면 그 값이 우선 적용되어 남아 있는 규칙을 검사하지 않으므로 주의합니다.</p>

<h3>남길 규칙을 순서대로 모으기</h3>

```python
remaining_rules = []
for rule in rules:
    if rule["category"] != category:
        remaining_rules.append(rule)
```

<p>삭제하려는 분류를 결과로 하는 규칙만 제외하고 나머지는 새 리스트에 차례대로 추가합니다. 같은 분류를 결과로 하는 규칙이 여러 개 있어도 모두 제외되며, 남은 규칙 사이의 순서는 바뀌지 않습니다.</p>

<p>반복문으로 <code>rules</code>를 순회하면서 그 리스트에서 바로 항목을 삭제하면 뒤의 항목이 앞으로 이동해 일부 규칙을 검사하지 못할 수 있습니다. 순회와 삭제를 분리하기 위해 남겨야 할 규칙을 먼저 모읍니다.</p>

<h3>기존 리스트의 내용을 변경하기</h3>

```python
rules[:] = remaining_rules
```

<p>함수는 호출할 때 전달받은 리스트를 직접 변경해야 합니다. <code>[:]</code>는 리스트의 전체 범위를 나타냅니다. 이 범위에 새 리스트를 대입하면 기존 리스트의 내용 전체가 교체됩니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">작성 방법</th><th align="left">함수 내부에서 일어나는 일</th><th align="center">호출한 쪽의 리스트</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>rules = remaining_rules</code></td><td align="left">매개변수 <code>rules</code>가 새 리스트를 가리킴</td><td align="center">변경되지 않음</td></tr>
    <tr><td align="center"><code>rules[:] = remaining_rules</code></td><td align="left">기존 리스트의 내용을 교체함</td><td align="center">변경됨</td></tr>
  </tbody>
</table>

<p>이처럼 슬라이싱 대입을 사용하면 함수를 호출한 쪽에서도 정리된 규칙 목록을 그대로 사용할 수 있습니다. 마지막으로 <code>categories.remove(category)</code>를 실행하여 분류 목록의 항목을 제거합니다.</p>

<p>예제의 분류 결과는 따로 저장하지 않고 <code>classify_equipment()</code>를 호출할 때마다 계산합니다. 분류 목록과 연결 정보가 정리되면 기존 메모나 종류를 변경하지 않고도 새로운 결과를 얻을 수 있습니다.</p>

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

<p><strong>정답 및 해설</strong><br>두 개 이상의 규칙에 해당하는 장비의 분류 결과가 달라질 수 있습니다. 처음 일치한 규칙을 적용하므로 삭제 대상과 관계없는 규칙의 순서는 그대로 유지해야 합니다.</p>

</details>


<details>
<summary>04. 함수 안에서 <code>rules[:] = remaining_rules</code> 대신 <code>rules = remaining_rules</code>를 사용하면 어떤 문제가 생길까요?</summary>

<p><strong>정답 및 해설</strong><br>함수 내부의 매개변수만 새 리스트를 가리키고, 호출한 쪽의 원래 리스트에는 삭제할 규칙이 그대로 남습니다. 기존 리스트의 내용을 바꾸려면 <code>rules[:]</code>에 남길 규칙을 대입해야 합니다.</p>

</details>

---

<p align="center"><a href="../05-Automatic-Classification-Rules/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../README.md">학습자료 목록</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
