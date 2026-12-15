<p align="center"><strong>학습자료 04</strong></p>
<h1 align="center">관리 번호로 메모와 분류 관리하기</h1>
<p align="center"><a href="../../Assignments/04-File-Manager-Metadata/README.md">과제 04</a></p>

---

<p>동아리에는 ‘삼각대’라는 이름의 장비가 두 대 있습니다. 한 대는 방송실에 있고, 다른 한 대는 강당에 있죠. 만약 강당에 있는 삼각대에만 ‘고정 나사 점검’이라는 메모를 남기려면 어떤 값을 기준으로 찾아야 할까요?</p>

<h2 id="record-id">1. 관리 번호로 한 건 찾기</h2>

<table align="center">
  <thead>
    <tr><th align="center">관리 번호</th><th align="left">장비명</th><th align="left">보관 장소</th><th align="left">종류</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>E101</code></td><td align="left">삼각대</td><td align="left">방송실</td><td align="left">촬영</td></tr>
    <tr><td align="center"><code>E102</code></td><td align="left">삼각대</td><td align="left">강당</td><td align="left">촬영</td></tr>
    <tr><td align="center"><code>E103</code></td><td align="left">연장선</td><td align="left">동아리실</td><td align="left">전기</td></tr>
  </tbody>
</table>

<p>장비 이름은 같을 수 있지만, <strong>관리 번호는 장비마다 고유하게 부여됩니다.</strong> 학습자료 03에서 자료 번호로 기록을 구분했던 것처럼, 이번 예제에서도 관리 번호를 기준으로 장비 한 건을 찾아 메모를 수정해 보겠습니다.</p>

<p align="center">
  <picture>
    <img src="images/record-id-memo-update.svg" width="100%" alt="관리 번호 E102와 일치하는 기록의 메모만 수정하고 반복문을 종료하는 과정">
  </picture>
</p>

<pre><code class="language-python">equipment = [
    {"id": "E101", "name": "삼각대", "kind": "촬영", "memo": "", "manual_category": ""},
    {"id": "E102", "name": "삼각대", "kind": "촬영", "memo": "", "manual_category": ""},
    {"id": "E103", "name": "연장선", "kind": "전기", "memo": "", "manual_category": ""},
]

for item in equipment:
    if item["id"] == "E102":
        item["memo"] = "고정 나사 점검"
        break</code></pre>

<h2 id="category">2. 직접 입력한 분류와 기본 분류 구별하기</h2>

<p>담당자가 분류를 직접 입력했다면 그 값을 우선 표시하고, 따로 입력한 값이 없다면 장비 종류에 맞는 기본 분류를 표시합니다. 기본 분류표에도 없는 종류라면 ‘미분류’로 표시합니다.</p>

<pre><code class="language-python">default_categories = {"촬영": "촬영 장비", "전기": "전기 장비"}


def get_category(item):
    if item["manual_category"]:
        return item["manual_category"]

    return default_categories.get(item["kind"], "미분류")</code></pre>

<p><code>manual_category</code>는 담당자가 직접 입력한 분류를 저장하는 항목입니다. 예를 들어 <code>E102</code>의 <code>manual_category</code>에 ‘점검 대기’를 넣으면 ‘점검 대기’로 표시됩니다. 반대로 이 값을 다시 빈 문자열로 바꾸면, 장비의 종류(<code>촬영</code>)에 맞는 기본 분류인 ‘촬영 장비’가 표시됩니다.</p>

<h2 id="save">3. 변경된 기록 저장하고 불러오기</h2>

<p>메모와 직접 입력한 분류는 프로그램을 종료했다가 다시 실행해도 유지되어야 하므로, 장비 기록과 함께 JSON 파일에 저장합니다. 반면 기본 분류는 파일을 다시 불러왔을 때 장비의 종류를 기준으로 다시 결정할 수 있습니다.</p>

<pre><code class="language-python">import json
from pathlib import Path

data_path = Path("equipment.json")

with data_path.open("w", encoding="utf-8") as file:
    json.dump(equipment, file, ensure_ascii=False, indent=2)

with data_path.open(encoding="utf-8") as file:
    restored_equipment = json.load(file)

print(restored_equipment[1]["memo"])</code></pre>

<p>이때 <code>ensure_ascii=False</code>를 지정하면 한글 메모를 유니코드 이스케이프 형태로 변환하지 않고 JSON 파일에 그대로 저장할 수 있습니다. 위 코드를 실행하면 <code>고정 나사 점검</code>이 출력됩니다.</p>

<h2 id="check">확인 문제</h2>

<h3>01. 이름이 같은 장비 구별하기</h3>

<p>강당에 있는 삼각대에만 메모를 남기려면 어떤 번호를 기준으로 찾아야 하나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> <code>E102</code>를 사용합니다.</p>
<p><strong>해설</strong> 두 장비의 이름은 모두 ‘삼각대’이므로 이름만으로는 구별할 수 없습니다. 강당 삼각대의 고유한 관리 번호인 <code>E102</code>를 기준으로 찾으면 해당 기록만 수정할 수 있습니다.</p>

</details>

<h3>02. 직접 입력한 분류를 지운 결과</h3>

<p><code>E102</code>의 분류에 ‘점검 대기’를 직접 입력했다가 그 값을 지우면 화면에 무엇이 표시되나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> ‘촬영 장비’가 표시됩니다.</p>
<p><strong>해설</strong> 직접 입력한 분류를 지우면 <code>manual_category</code>가 빈 문자열이 됩니다. 따라서 <code>kind</code>에 저장된 ‘촬영’에 맞는 기본 분류를 표시합니다. 기존 메모는 그대로 유지됩니다.</p>

</details>

<h3>03. 다시 실행해도 남아 있어야 할 값</h3>

<p>프로그램을 종료했다가 다시 실행했을 때 이전 상태를 복원하려면, 기본 장비 정보와 함께 어떤 값을 저장해야 하나요?</p>

<details>
<summary>정답 및 해설</summary>

<p><strong>정답</strong> 메모와 직접 입력한 분류입니다.</p>
<p><strong>해설</strong> 메모와 직접 입력한 분류는 장비마다 저장해야 하는 값입니다. 기본 분류는 파일을 불러온 뒤 장비의 종류를 기준으로 다시 결정할 수 있습니다.</p>

</details>

---

<p align="center"><a href="../03-Record-Management/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../05-Automatic-Classification-Rules/README.md">다음 학습자료 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
