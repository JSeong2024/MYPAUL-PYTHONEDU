<p align="center"><strong>학습자료 04</strong></p>
<h1 align="center">관리 번호로 메모와 분류 관리하기</h1>
<p align="center"><a href="../../Assignments/04-File-Manager-Metadata/README.md">과제 04</a></p>

---

<h2 id="problem">문제 설명</h2>

<p>동아리에는 이름이 같은 삼각대 두 대가 있습니다. 한 대는 방송실에, 다른 한 대는 강당에 있습니다. 강당 삼각대에만 ‘고정 나사 점검’이라는 메모를 남기고, 점검이 필요한 동안 ‘점검 대기’로 분류하려고 합니다.</p>

<p>이번 예제에서는 관리 번호로 장비 한 건을 구분하여 메모와 분류를 변경하고, 장비 기록을 JSON 파일에 저장한 뒤 다시 불러오는 프로그램을 구현해 보겠습니다.</p>

<h3>장비 목록</h3>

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

<h3>기본 분류표</h3>

<table align="center">
  <thead>
    <tr><th align="left">종류</th><th align="left">기본 분류</th></tr>
  </thead>
  <tbody>
    <tr><td>촬영</td><td>촬영 장비</td></tr>
    <tr><td>전기</td><td>전기 장비</td></tr>
  </tbody>
</table>

<h3>처리 조건</h3>

<ol>
  <li>관리 번호로 장비 한 건을 찾아 메모와 직접 입력한 분류를 변경합니다. 번호가 존재하지 않으면 기존 기록을 변경하지 않습니다.</li>
  <li>직접 입력한 분류가 있다면 해당 값을 우선 표시합니다.</li>
  <li>직접 입력한 분류가 없다면 종류에 따른 기본 분류를 표시합니다. 기본 분류표에도 없는 종류는 ‘미분류’로 표시합니다.</li>
  <li>전체 장비 기록을 <code>equipment.json</code>에 저장합니다. 프로그램을 다시 실행할 때 파일이 있으면 저장한 기록을 불러오고, 없으면 초기 데이터를 사용합니다.</li>
</ol>

<h3>예상 결과</h3>

<p>처음 실행하여 <code>E102</code>를 수정하고 저장·복원하는 과정은 다음과 같습니다. ‘없음’은 빈 문자열을 뜻하며, <code>E101</code>과 <code>E103</code>의 메모와 직접 입력한 분류는 변경하지 않습니다.</p>

<table align="center">
  <thead>
    <tr><th align="left">처리 단계</th><th align="left">메모</th><th align="left">직접 입력한 분류</th><th align="left">분류 결과</th></tr>
  </thead>
  <tbody>
    <tr><td>초기 상태</td><td>없음</td><td>없음</td><td>촬영 장비</td></tr>
    <tr><td>메모 수정</td><td>고정 나사 점검</td><td>없음</td><td>촬영 장비</td></tr>
    <tr><td>분류 직접 입력</td><td>고정 나사 점검</td><td>점검 대기</td><td>점검 대기</td></tr>
    <tr><td>저장 후 복원</td><td>고정 나사 점검</td><td>점검 대기</td><td>점검 대기</td></tr>
    <tr><td>직접 입력한 분류 해제</td><td>고정 나사 점검</td><td>없음</td><td>촬영 장비</td></tr>
  </tbody>
</table>

<h2 id="record-id">1. 관리 번호로 장비 구별하기</h2>

<p>장비 이름은 같을 수 있지만 관리 번호는 장비마다 고유하게 부여합니다. 학습자료 03에서 자료 번호로 기록을 구별했던 것처럼, 장비를 수정할 때도 리스트의 위치나 장비명이 아닌 관리 번호를 기준으로 찾습니다.</p>

<p align="center">
  <picture>
    <img src="images/record-id-memo-update.svg" width="100%" alt="관리 번호 E102와 일치하는 기록의 메모만 수정하고 반복문을 종료하는 과정">
  </picture>
</p>

<p>메모와 분류는 장비별로 따로 저장합니다. 따라서 강당 삼각대의 기록을 수정해도 이름이 같은 방송실 삼각대의 내용은 변경되지 않습니다.</p>

<h2 id="design">2. 해결 방법 설계하기</h2>

<p>메모와 직접 입력한 분류는 담당자가 입력한 정보이므로 장비별로 저장해야 합니다. 반면 분류 결과는 직접 입력한 값과 장비의 종류를 이용해 다시 결정할 수 있습니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">데이터 항목</th><th align="left">역할</th><th align="left">관리 방법</th></tr>
  </thead>
  <tbody>
    <tr><td align="center"><code>id</code></td><td>관리 번호</td><td>장비를 구별하는 고유한 값</td></tr>
    <tr><td align="center"><code>name</code>, <code>kind</code></td><td>장비명, 종류</td><td>기존 장비 정보 유지</td></tr>
    <tr><td align="center"><code>memo</code></td><td>메모</td><td>선택한 장비의 값 수정 및 저장</td></tr>
    <tr><td align="center"><code>manual_category</code></td><td>직접 입력한 분류</td><td>분류명을 저장하고, 해제할 때 빈 문자열 사용</td></tr>
    <tr><td align="center"><code>default_categories</code></td><td>기본 분류표</td><td>장비 종류를 키로 하여 기본 분류 확인</td></tr>
  </tbody>
</table>

<p>장비를 찾는 기능과 분류 결과를 계산하는 기능을 구분합니다. 이렇게 하면 메모나 직접 입력한 분류를 변경할 때마다 기본 분류표를 수정할 필요가 없습니다.</p>

<ol>
  <li>관리 번호로 장비 기록을 찾습니다.</li>
  <li>찾은 장비의 메모를 수정합니다.</li>
  <li>직접 입력한 분류를 우선 적용하는 분류 함수를 작성합니다.</li>
  <li>직접 입력한 분류의 값을 변경하거나 해제합니다.</li>
  <li>장비 기록 전체를 JSON 파일에 저장합니다.</li>
  <li>저장된 정보를 불러와 메모 및 분류 결과를 확인합니다.</li>
</ol>

<h2 id="implementation">3. 단계별로 구현하기</h2>

<h3>STEP 1. 관리 번호로 장비 한 건 찾기</h3>

```python
def find_equipment(equipment, number):
    for item in equipment:
        if item["id"] == number:
            return item
    return None
```

<p>반복문으로 장비 기록을 확인하고 관리 번호가 일치하면 해당 딕셔너리를 반환합니다. 번호를 찾지 못하면 <code>None</code>을 반환합니다. 수정하거나 분류를 직접 입력할 때도 같은 함수를 사용합니다.</p>

<h3>STEP 2. 선택한 장비의 메모 수정하기</h3>

```python
def update_memo(equipment, number, memo):
    item = find_equipment(equipment, number)
    if item is None:
        return False

    item["memo"] = memo
    return True
```

<p>관리 번호로 장비를 찾은 뒤 해당 딕셔너리의 <code>memo</code> 값만 변경합니다. 장비를 찾지 못했다면 <code>False</code>를 반환하고 기존 기록을 유지합니다. 변경에 성공했다면 <code>True</code>를 반환합니다.</p>

<h3 id="category">STEP 3. 직접 입력한 분류와 기본 분류 구별하기</h3>

<p>장비별 정보와 별도로 종류에 따른 기본 분류를 딕셔너리로 관리합니다.</p>

```python
default_categories = {"촬영": "촬영 장비", "전기": "전기 장비"}


def get_category(item):
    if item["manual_category"]:
        return item["manual_category"]

    return default_categories.get(item["kind"], "미분류")
```

<p>직접 입력한 분류는 <code>manual_category</code>에 저장합니다. 비어 있지 않은 문자열이면 참으로 처리되므로 그 값을 바로 반환합니다. 빈 문자열이라면 <code>default_categories.get()</code>을 이용하여 장비 종류에 맞는 기본 분류를 가져옵니다. 기본 분류표에 해당 종류가 없으면 두 번째 인수인 ‘미분류’를 반환합니다.</p>

<h3>STEP 4. 분류를 직접 입력하거나 해제하기</h3>

```python
def set_manual_category(equipment, number, category):
    item = find_equipment(equipment, number)
    if item is None:
        return False

    item["manual_category"] = category
    return True
```

<p>메모를 변경할 때와 같은 방식으로 장비를 찾아 <code>manual_category</code>의 값만 바꿉니다. 예를 들어 <code>set_manual_category(equipment, "E102", "점검 대기")</code>를 호출하면 <code>E102</code>의 직접 입력한 분류가 ‘점검 대기’가 됩니다.</p>

<p>같은 함수에 빈 문자열을 전달하면 직접 입력한 분류가 해제됩니다. 이때 메모와 종류는 그대로 남아 있으므로 <code>get_category()</code>가 종류에 맞는 기본 분류를 다시 반환합니다.</p>

<h3 id="save">STEP 5. JSON 파일에 장비 기록 저장하기</h3>

<p>지금까지 변경한 값은 프로그램의 리스트에만 있으므로 종료하면 사라집니다. JSON은 리스트와 딕셔너리로 구성된 데이터를 파일에 저장하고 다시 읽을 수 있는 형식입니다.</p>

```python
import json
from pathlib import Path


def save_equipment(path, equipment):
    with path.open("w", encoding="utf-8") as file:
        json.dump(equipment, file, ensure_ascii=False, indent=2)
```

<p><code>json.dump()</code>는 파이썬 데이터를 JSON 형식으로 파일에 기록합니다. <code>ensure_ascii=False</code>를 지정하면 한글을 그대로 저장할 수 있고, <code>indent=2</code>는 내용을 두 칸씩 들여써 읽기 쉽게 합니다. 분류 결과는 장비 종류와 직접 입력한 분류를 이용하여 다시 계산할 수 있으므로 별도로 저장하지 않습니다.</p>

<h3>STEP 6. 저장된 장비 기록 불러오기</h3>

```python
def load_equipment(path, initial_equipment):
    if not path.exists():
        return initial_equipment

    with path.open(encoding="utf-8") as file:
        return json.load(file)
```

<p><code>path.exists()</code>로 저장 파일이 있는지 확인합니다. 파일이 없다면 초기 장비 목록을 사용합니다. 파일이 있다면 <code>json.load()</code>를 이용하여 저장된 리스트와 딕셔너리를 복원합니다. 복원한 장비도 관리 번호를 기준으로 찾아 수정하고 분류할 수 있습니다.</p>

<p>이 예제는 올바른 형식의 JSON 파일을 전제로 합니다. 파일이 손상되면 오류가 발생하므로 임의로 기존 파일을 덮어쓰지 않도록 주의합니다.</p>

<h2 id="example-code">4. 전체 예제 코드</h2>

<p>아래 코드를 별도 실습 폴더의 <code>equipment_metadata.py</code>로 저장하고 실행해 보세요. 처음 확인할 때는 해당 폴더에 <code>equipment.json</code>이 없어야 합니다. 장비 기록을 출력하는 함수와 기능을 확인하기 위한 호출을 포함했습니다.</p>

```python
import json
from pathlib import Path


initial_equipment = [
    {"id": "E101", "name": "삼각대", "kind": "촬영", "memo": "", "manual_category": ""},
    {"id": "E102", "name": "삼각대", "kind": "촬영", "memo": "", "manual_category": ""},
    {"id": "E103", "name": "연장선", "kind": "전기", "memo": "", "manual_category": ""},
]

default_categories = {"촬영": "촬영 장비", "전기": "전기 장비"}


def find_equipment(equipment, number):
    for item in equipment:
        if item["id"] == number:
            return item
    return None


def update_memo(equipment, number, memo):
    item = find_equipment(equipment, number)
    if item is None:
        return False

    item["memo"] = memo
    return True


def get_category(item):
    if item["manual_category"]:
        return item["manual_category"]

    return default_categories.get(item["kind"], "미분류")


def set_manual_category(equipment, number, category):
    item = find_equipment(equipment, number)
    if item is None:
        return False

    item["manual_category"] = category
    return True


def save_equipment(path, equipment):
    with path.open("w", encoding="utf-8") as file:
        json.dump(equipment, file, ensure_ascii=False, indent=2)


def load_equipment(path, initial_equipment):
    if not path.exists():
        return initial_equipment

    with path.open(encoding="utf-8") as file:
        return json.load(file)


def show_equipment(title, equipment):
    print(title)
    for item in equipment:
        memo = item["memo"] or "없음"
        print(item["id"], memo, get_category(item))


data_path = Path("equipment.json")
equipment = load_equipment(data_path, initial_equipment)
show_equipment("[불러온 기록]", equipment)

update_memo(equipment, "E102", "고정 나사 점검")
show_equipment("[메모 수정]", equipment)

set_manual_category(equipment, "E102", "점검 대기")
show_equipment("[분류 직접 입력]", equipment)

save_equipment(data_path, equipment)
restored_equipment = load_equipment(data_path, initial_equipment)
show_equipment("[저장 후 복원]", restored_equipment)

set_manual_category(restored_equipment, "E102", "")
show_equipment("[직접 입력한 분류 해제]", restored_equipment)
save_equipment(data_path, restored_equipment)
```

<h2 id="example-result">5. 실행 결과 확인하기</h2>

<p>저장 파일이 없는 상태에서 처음 실행하면 다음과 같이 출력됩니다. 각 장비의 관리 번호, 메모, 분류 결과를 순서대로 확인합니다.</p>

```text
[불러온 기록]
E101 없음 촬영 장비
E102 없음 촬영 장비
E103 없음 전기 장비
[메모 수정]
E101 없음 촬영 장비
E102 고정 나사 점검 촬영 장비
E103 없음 전기 장비
[분류 직접 입력]
E101 없음 촬영 장비
E102 고정 나사 점검 점검 대기
E103 없음 전기 장비
[저장 후 복원]
E101 없음 촬영 장비
E102 고정 나사 점검 점검 대기
E103 없음 전기 장비
[직접 입력한 분류 해제]
E101 없음 촬영 장비
E102 고정 나사 점검 촬영 장비
E103 없음 전기 장비
```

<p>저장한 정보를 불러왔을 때 <code>E102</code>의 메모와 ‘점검 대기’ 분류가 유지됩니다. 직접 입력한 분류를 해제하면 메모는 유지되면서 분류 결과가 ‘촬영 장비’로 바뀝니다.</p>

<p>마지막 저장은 분류를 해제한 상태까지 반영하기 위한 것입니다. 프로그램을 다시 실행하면 최초 출력인 ‘불러온 기록’에서 메모가 복원되고 분류 결과가 ‘촬영 장비’로 표시되는지 확인해 보세요. 이후 고정된 실습 코드가 같은 변경 과정을 다시 수행합니다.</p>

<p>학습자료 05에서는 종류에 따른 기본 분류를 확장하여 메모와 종류 등 여러 조건을 자동 분류 규칙으로 표현하고, 규칙을 적용하는 순서에 따라 분류 결과를 결정하는 방법을 다룹니다.</p>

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
