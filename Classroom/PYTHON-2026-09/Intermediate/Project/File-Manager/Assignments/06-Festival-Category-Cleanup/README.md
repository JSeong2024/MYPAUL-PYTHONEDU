<p align="center"><strong>과제 06</strong></p>
<h1 align="center">삭제한 분류와 연결된 기록 정리하기</h1>
<p align="center"><a href="../../Resources/06-Category-Cleanup/README.md">학습자료 06</a></p>

---

<p>축제 운영팀에서는 그동안 여러 부스의 요청을 ‘부스 지원’이라는 하나의 분류로 관리해 왔습니다. 그러나 지원 업무를 보다 세부적으로 구분하기 위해 분류 목록에서 ‘부스 지원’ 항목을 삭제하기로 했습니다.</p>

<p>삭제할 분류 항목과 연결된 직접 입력한 분류 및 자동 분류 규칙을 정리하는 <code>remove_category()</code> 함수를 작성하세요.</p>

<p>과제 05와 같은 예제 요청 세 건을 사용합니다. <code>R101</code>에는 ‘부스 지원’을 직접 입력하고, 기존 <strong>‘의자 → 비품 지원’ 규칙의 분류 결과를 ‘부스 지원’으로 변경한 상태</strong>에서 시작합니다. <code>R102</code>의 ‘개장 전’ 메모와 나머지 규칙은 그대로 유지합니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">요청 번호</th><th align="left">요청 항목</th><th align="left">삭제 전</th><th align="left">‘부스 지원’ 삭제 후</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>R101</code></td><td align="left">멀티탭 지원</td><td align="left">부스 지원 · 직접 입력</td><td align="left"><strong>전기 지원</strong> · 직접 입력한 분류를 지운 뒤 지원 분야 규칙 적용</td></tr>
    <tr><td align="center"><code>R102</code></td><td align="left">멀티탭 지원</td><td align="left">개장 전 준비 · 자동 분류</td><td align="left"><strong>개장 전 준비</strong> · ‘개장 전’ 메모 규칙 유지</td></tr>
    <tr><td align="center"><code>R103</code></td><td align="left">의자 추가 지원</td><td align="left">부스 지원 · 자동 분류</td><td align="left"><strong>미분류</strong> · 해당 규칙을 제거한 뒤 일치하는 규칙이 없음</td></tr>
  </tbody>
</table>

<p align="center">
  <picture>
    <img src="images/festival-category-cleanup.svg" width="100%" alt="부스 지원 항목 삭제 전후의 요청 기록, 직접 입력한 분류, 자동 분류 규칙 및 분류 결과 비교">
  </picture>
</p>

<h2 id="spec">구현 요구사항</h2>

<ol>
  <li>삭제할 분류명이 분류 목록에 없거나 ‘미분류’라면 <strong>아무 데이터도 변경하지 않습니다.</strong></li>
  <li>직접 입력한 분류(<code>manual_category</code>)가 삭제할 분류명과 일치하는 요청을 모두 찾아 해당 값을 빈 문자열로 바꿉니다.</li>
  <li>분류 결과(<code>category</code>)가 삭제할 분류명과 일치하는 자동 분류 규칙을 모두 제거합니다. <strong>남은 규칙의 순서는 유지합니다.</strong></li>
  <li>분류 목록에서 해당 항목을 삭제합니다. 요청 번호, 신청 부스, 요청 항목, 지원 분야, 메모는 그대로 유지합니다.</li>
</ol>

<h2 id="starter">시작 코드</h2>

<p>아래 코드를 <code>remove_festival_category.py</code>로 저장하고 <code>remove_category()</code> 함수의 TODO를 채우세요. 분류 결과를 결정하고 출력하는 함수는 제공됩니다.</p>

<pre><code class="language-python">requests = [
    {
        "id": "R101", "booth": "전시부", "item": "멀티탭 지원",
        "kind": "전기", "memo": "", "manual_category": "부스 지원",
    },
    {
        "id": "R102", "booth": "체험부", "item": "멀티탭 지원",
        "kind": "전기", "memo": "개장 전", "manual_category": "",
    },
    {
        "id": "R103", "booth": "안내부", "item": "의자 추가 지원",
        "kind": "비품", "memo": "", "manual_category": "",
    },
]

categories = ["개장 전 준비", "전기 지원", "부스 지원", "미분류"]

rules = [
    {"field": "memo", "operator": "contains", "value": "개장 전", "category": "개장 전 준비"},
    {"field": "kind", "operator": "equals", "value": "전기", "category": "전기 지원"},
    {"field": "item", "operator": "contains", "value": "의자", "category": "부스 지원"},
]


def classify_request(request, rules):
    if request["manual_category"]:
        return request["manual_category"]

    for rule in rules:
        actual = request[rule["field"]]
        expected = rule["value"]

        if rule["operator"] == "contains":
            matches = expected in actual
        else:
            matches = actual == expected

        if matches:
            return rule["category"]

    return "미분류"


def remove_category(category, categories, requests, rules):
    # TODO: 삭제할 수 있는 분류인지 확인하세요.
    # TODO: 직접 입력한 분류, 자동 분류 규칙, 분류 목록을 정리하세요.
    # 함수 호출이 끝난 뒤에도 변경 사항이 유지되도록
    # 전달받은 리스트와 그 안의 기록을 수정하세요.
    pass


def show_requests(title, requests, rules):
    print(title)
    for request in requests:
        print(request["id"], classify_request(request, rules))


show_requests("[삭제 전]", requests, rules)
remove_category("부스 지원", categories, requests, rules)
show_requests("[삭제 후]", requests, rules)</code></pre>

<details>
<summary><strong>Hint! 남길 규칙은 어떻게 정리할까요?</strong></summary>

<p>규칙 목록을 앞에서부터 차례로 확인하면서 <strong>삭제할 분류를 결과로 반환하지 않는 규칙만</strong> 새 리스트에 담으세요.</p>

<p>그다음 기존 <code>rules</code> 리스트의 내용을 새 리스트의 내용으로 교체하면, 함수를 호출한 쪽에서도 변경된 규칙 목록을 확인할 수 있습니다.</p>

<pre><code class="language-python"># 예시: 리스트 자체를 새로 대입(=)하지 않고, 내부 내용([:])만 교체하기
new_rules = []
for rule in rules:
    if rule["category"] != category:
        new_rules.append(rule)

rules[:] = new_rules</code></pre>

<p><code>rules = new_rules</code>는 함수 내부의 변수에 새 리스트를 대입하는 코드입니다. 반면 <code>rules[:] = new_rules</code>는 기존 리스트의 내용 전체를 변경하는 코드입니다.</p>
</details>

<h2 id="example">실행 예시</h2>

<p>각 예시는 시작 코드의 <code>remove_category()</code> 호출에 전달하는 분류명만 바꾸어 초기 상태에서 실행합니다.</p>

<h3>예시 1. 삭제할 수 있는 분류 항목</h3>

<p><strong>함수 호출</strong></p>

<pre><code class="language-python">remove_category("부스 지원", categories, requests, rules)</code></pre>

<p><strong>실행 결과</strong></p>

<pre><code>[삭제 전]
R101 부스 지원
R102 개장 전 준비
R103 부스 지원
[삭제 후]
R101 전기 지원
R102 개장 전 준비
R103 미분류</code></pre>

<h3>예시 2. 삭제할 수 없는 분류 항목</h3>

<p><strong>함수 호출</strong></p>

<pre><code class="language-python">remove_category("미분류", categories, requests, rules)</code></pre>

<p><strong>실행 결과</strong></p>

<pre><code>[삭제 전]
R101 부스 지원
R102 개장 전 준비
R103 부스 지원
[삭제 후]
R101 부스 지원
R102 개장 전 준비
R103 부스 지원</code></pre>

<h3>예시 3. 분류 목록에 없는 항목</h3>

<p><strong>함수 호출</strong></p>

<pre><code class="language-python">remove_category("시설 지원", categories, requests, rules)</code></pre>

<p><strong>실행 결과</strong></p>

<pre><code>[삭제 전]
R101 부스 지원
R102 개장 전 준비
R103 부스 지원
[삭제 후]
R101 부스 지원
R102 개장 전 준비
R103 부스 지원</code></pre>

<h2 id="check">실행 점검</h2>

<p>필요한 경우 출력 코드를 추가하여 아래 항목을 순서대로 확인하세요.</p>

<ol>
  <li>분류 목록에서 ‘부스 지원’ 항목이 삭제되었는지 확인하세요.</li>
  <li><code>R101</code>의 직접 입력한 분류가 비어 있고, 분류 결과가 ‘전기 지원’으로 바뀌었는지 확인하세요.</li>
  <li><code>R102</code>의 메모 ‘개장 전’과 분류 결과 ‘개장 전 준비’가 그대로 유지되는지 확인하세요.</li>
  <li>‘의자 → 부스 지원’ 규칙이 제거되고, <code>R103</code>의 분류 결과가 ‘미분류’로 바뀌었는지 확인하세요.</li>
  <li>남은 자동 분류 규칙의 순서가 <strong>‘개장 전 준비’ → ‘전기 지원’</strong>인지 확인하세요.</li>
</ol>

<p>추가로 삭제할 분류명을 ‘미분류’와 분류 목록에 없는 ‘시설 지원’으로 각각 바꾸어 처음부터 실행하세요. 두 경우 모두 <strong>분류 목록, 요청 기록, 자동 분류 규칙</strong>에 변경이 없어야 합니다.</p>

<h2 id="submit">제출</h2>

<p><code>remove_festival_category.py</code>와 삭제 전후 실행 결과를 제출하세요. <strong>삭제 전 분류 결과가 모두 ‘부스 지원’이었던 <code>R101</code>과 <code>R103</code>이 삭제 후 서로 다르게 분류된 이유</strong>를 한두 문장으로 설명해 주세요.</p>

---

<p align="center"><a href="../05-File-Manager-Rules/README.md">← 이전 과제</a> &nbsp;│&nbsp; <a href="../README.md">과제 목록</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
