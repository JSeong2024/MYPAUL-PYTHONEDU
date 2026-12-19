<p align="center"><strong>학습자료 03</strong></p>
<h1 align="center">기록 조회와 관리</h1>
<p align="center"><a href="../../Assignments/03-Lost-and-Found/README.md">과제 03</a></p>

---

<h2 id="problem">문제 설명</h2>

<p>학교 방송부에서는 촬영한 자료마다 제목, 종류, 메모를 기록합니다. 기록이 많아지면서 원하는 자료를 찾거나 수정하기 위해 전체 목록을 하나씩 확인해야 하는 번거로움이 생겼습니다.</p>

<p>파일에서 촬영 기록을 불러와 조건에 맞는 자료를 조회하고, 기록을 등록·수정·삭제한 뒤 변경된 전체 기록을 다시 저장하는 프로그램을 구현해 보겠습니다.</p>

<h3>촬영 기록 목록</h3>

<table align="center">
  <thead><tr><th align="center">자료 번호</th><th align="left">제목</th><th align="left">종류</th><th align="left">메모</th></tr></thead>
  <tbody>
    <tr><td align="center">101</td><td align="left">운동회</td><td align="left">영상</td><td>오전 계주 결승</td></tr>
    <tr><td align="center">102</td><td align="left">운동회</td><td align="left">영상</td><td>오후 응원전</td></tr>
    <tr><td align="center">103</td><td align="left">운동회</td><td align="left">사진</td><td>계주 출발선</td></tr>
    <tr><td align="center">104</td><td align="left">동아리 발표회</td><td align="left">영상</td><td>밴드부 공연</td></tr>
  </tbody>
</table>

<h3>입력 파일</h3>

<p><a href="./records.txt">records.txt</a>를 내려받아 Python 파일과 같은 폴더에 저장합니다. 파일의 각 줄은 자료 번호, 제목, 종류, 메모 순으로 구성되어 있으며, 각 항목은 <code>|</code>로 구분합니다.</p>

```text
101|운동회|영상|오전 계주 결승
102|운동회|영상|오후 응원전
103|운동회|사진|계주 출발선
104|동아리 발표회|영상|밴드부 공연
```

<h3>처리 조건</h3>

<ol>
  <li>파일에서 전체 촬영 기록을 불러옵니다.</li>
  <li>종류에 따라 필터링하거나 제목과 메모를 검색합니다. 두 조건을 함께 적용할 수 있으며, 조건을 해제하면 다시 전체 기록을 조회할 수 있습니다.</li>
  <li>자료 번호를 기준으로 특정 기록의 메모를 수정하거나 해당 기록을 삭제합니다. 번호가 존재하지 않으면 기존 기록을 변경하지 않습니다.</li>
  <li>새 기록을 등록할 때 기존 자료 번호와 중복되는지 확인합니다.</li>
  <li>조회 결과와 관계없이 변경된 전체 기록을 <code>updated_records.txt</code>에 저장하고 다시 불러옵니다.</li>
</ol>

<h3>예상 결과</h3>

<p>기능 확인을 위해 101번의 메모를 ‘오전 이어달리기 결승’으로 수정하고, 105번(학교 축제·사진·무대 준비)을 등록한 뒤 102번을 삭제합니다. 저장 후에는 101, 103, 104, 105번 기록이 남아 있어야 합니다. 이번 예제는 메뉴 대신 정해진 함수 호출로 각 기능을 확인합니다.</p>

<a id="1-여러-기록을-리스트로-관리하기"></a>

<h2 id="record-list">1. 여러 기록을 리스트로 관리하기</h2>

<p>한 건의 촬영 기록에는 자료 번호, 제목, 종류, 메모가 들어 있습니다. 딕셔너리로 한 건의 정보를 묶고, 리스트를 이용하여 여러 건을 관리합니다.</p>

```python
records = [
    {"id": "101", "title": "운동회", "kind": "영상", "memo": "오전 계주 결승"},
    {"id": "102", "title": "운동회", "kind": "영상", "memo": "오후 응원전"}
]

print(records[0]["memo"])
```

<p>위 코드는 첫 번째 기록의 메모인 ‘오전 계주 결승’을 출력합니다. 하지만 목록의 순서를 바꾸거나 일부 기록만 골라내면 리스트에서의 위치가 달라질 수 있습니다. 제목이 같은 자료를 구별하거나 특정 기록을 수정하려면 자료마다 고유한 <strong>자료 번호</strong>를 기준으로 찾는 것이 좋습니다. 자료 번호는 파일에서 읽어 온 문자열로 관리합니다.</p>

<h2 id="design">2. 해결 방법 설계하기</h2>

<p>조회 결과는 검색 조건에 따라 달라지지만, 조건에 맞지 않는 기록도 전체 목록에는 남아 있어야 합니다. 따라서 전체 기록을 담는 리스트와 조회 결과를 담는 리스트를 구분하고, 등록·수정·삭제는 전체 기록에 반영하도록 설계합니다.</p>

<table align="center">
  <thead>
    <tr><th align="center">기능</th><th align="left">사용할 데이터</th><th align="left">처리 방법</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">불러오기</td><td>입력 파일</td><td>각 줄을 딕셔너리로 만들어 전체 기록 리스트에 추가</td></tr>
    <tr><td align="center">필터링·검색</td><td>전체 기록 또는 앞 단계의 조회 결과</td><td>조건을 만족하는 기록을 새 리스트에 담아 반환</td></tr>
    <tr><td align="center">수정·삭제</td><td>전체 기록</td><td>자료 번호로 대상 기록을 찾아 변경 또는 제거</td></tr>
    <tr><td align="center">등록</td><td>전체 기록</td><td>자료 번호가 중복되지 않을 때만 새 기록 추가</td></tr>
    <tr><td align="center">저장</td><td>전체 기록</td><td>모든 기록을 구분 형식에 맞춰 파일에 기록</td></tr>
  </tbody>
</table>

<p>종류 조건과 검색어는 각각 관리합니다. 예를 들어 ‘영상’ 필터를 적용한 상태에서 ‘계주’를 검색하면 두 조건을 모두 만족하는 101번만 표시됩니다. 검색어를 유지한 채 종류 조건을 ‘전체’로 변경하면 103번도 조회됩니다.</p>

<p align="center">
  <picture>
    <img src="images/record-filter-and-search.svg" width="100%" alt="전체 기록 네 건에 영상 필터와 계주 검색어를 함께 적용하는 과정">
  </picture>
</p>

<p>각 기능을 함수로 나누면 필요한 기능만 반복해서 호출할 수 있습니다. 먼저 파일을 읽는 함수부터 작성한 뒤 조회, 변경, 저장 기능을 연결합니다.</p>

<a id="7-기능을-함수로-나누기"></a>

<h2 id="implementation">3. 단계별로 구현하기</h2>

<a id="2-기록-불러오기"></a>

<h3 id="load">STEP 1. 파일에서 기록 불러오기</h3>

```python
def load_records(filename):
    records = []

    with open(filename, encoding="utf-8-sig") as file:
        for line in file:
            line = line.rstrip("\r\n")
            if not line.strip():
                continue

            number, title, kind, memo = line.split("|", 3)
            records.append({
                "id": number, "title": title,
                "kind": kind, "memo": memo
            })

    return records
```

<p><code>split("|", 3)</code>은 문자열을 구분 기호 <code>|</code>를 기준으로 최대 세 번 나눕니다. 나눈 네 값을 각각의 변수에 저장하고, 딕셔너리를 만들어 리스트에 추가합니다. <code>rstrip("\r\n")</code>은 줄 끝의 줄바꿈을 제거하며, 내용이 없는 줄은 <code>continue</code>로 건너뜁니다.</p>

<p>이 예제에서는 처음 제공하는 파일의 각 줄에 네 항목이 있고 자료 번호가 중복되지 않는다고 가정합니다. 불러온 전체 기록을 반환하면 다른 함수에서도 사용할 수 있습니다.</p>

<a id="3-필터링과-검색"></a>

<h3>STEP 2. 종류에 따라 기록 필터링하기</h3>

```python
def filter_kind(records, kind):
    result = []
    for record in records:
        if kind == "전체" or record["kind"] == kind:
            result.append(record)
    return result
```

<p>종류가 ‘전체’이거나 기록의 종류가 선택한 종류와 일치할 경우 새 리스트에 추가합니다. 원래 리스트의 항목을 삭제하지 않으므로 필터를 해제하면 전체 기록을 다시 조회할 수 있습니다.</p>

<h3>STEP 3. 검색어로 기록 찾기</h3>

```python
def search_records(records, keyword):
    result = []
    for record in records:
        if not keyword or keyword in record["title"] or keyword in record["memo"]:
            result.append(record)
    return result
```

<p>제목이나 메모 중 한 곳에라도 검색어가 포함되면 해당 기록을 결과 리스트에 담습니다. 빈 검색어는 모든 기록을 반환합니다.</p>

```python
kind = "영상"
keyword = "계주"
result = search_records(filter_kind(records, kind), keyword)
```

<p>먼저 종류에 따라 골라낸 리스트를 검색 함수에 전달하면 두 조건을 함께 적용할 수 있습니다. 종류만 ‘전체’로 바꾸고 같은 검색어로 다시 호출하거나, 검색어만 빈 문자열로 바꾸는 등 각 조건을 독립적으로 변경할 수 있습니다. 이 코드는 전체 기록을 불러온 뒤 실행하는 사용 예시입니다.</p>

<a id="4-선택한-기록-수정하기"></a>

<h3>STEP 4. 자료 번호로 기록 수정하기</h3>

<p>번호로 기록을 찾는 기능은 수정, 등록, 삭제에 공통으로 필요합니다. 먼저 기록 한 건을 반환하는 함수를 작성합니다.</p>

```python
def find_record(records, number):
    for record in records:
        if record["id"] == number:
            return record
    return None


def update_memo(records, number, memo):
    record = find_record(records, number)
    if record is None:
        return False

    record["memo"] = memo
    return True
```

<p><code>find_record()</code>는 번호가 일치한 딕셔너리를 반환하며, 찾지 못했다면 <code>None</code>을 반환합니다. 수정 함수는 기록이 존재할 때만 메모를 변경합니다. <code>True</code>는 수정 성공, <code>False</code>는 수정하지 못했음을 나타냅니다.</p>

<p>필터링한 리스트에 기존 딕셔너리를 담으면 두 리스트가 같은 딕셔너리를 참조합니다. 따라서 조회 결과의 딕셔너리에서 메모를 변경해도 전체 기록에 반영될 수 있습니다. 이 예제에서는 전체 기록에서 자료 번호로 대상을 찾아 수정합니다.</p>

<h3>STEP 5. 새로운 기록 등록하기</h3>

```python
def add_record(records, record):
    if find_record(records, record["id"]) is not None:
        return False

    records.append(record)
    return True
```

<p>등록하려는 자료 번호가 이미 존재하면 <code>False</code>를 반환하고 기존 기록을 유지합니다. 중복되지 않을 때만 <code>append()</code>로 새 기록을 전체 리스트에 추가합니다. 예제에서는 등록할 딕셔너리의 필수 항목과 값이 올바르다고 가정합니다. 직접 입력받는 프로그램을 작성할 때는 빈 값과 구분 기호, 줄바꿈도 검사해야 합니다.</p>

<h3>STEP 6. 자료 번호로 기록 삭제하기</h3>

```python
def delete_record(records, number):
    record = find_record(records, number)
    if record is None:
        return False

    records.remove(record)
    return True
```

<p>삭제할 기록을 먼저 찾고, 존재하면 <code>remove()</code>로 전체 리스트에서 제거합니다. 조회 결과가 아닌 전체 기록에서 삭제해야 다음 조회나 저장에도 반영됩니다. 번호가 존재하지 않으면 리스트를 변경하지 않습니다.</p>

<a id="6-변경된-기록-저장하기"></a>

<h3>STEP 7. 변경된 전체 기록 저장하기</h3>

```python
def save_records(filename, records):
    with open(filename, "w", encoding="utf-8") as file:
        for record in records:
            line = f'{record["id"]}|{record["title"]}|{record["kind"]}|{record["memo"]}'
            file.write(line + "\n")
```

<p>딕셔너리의 값을 처음 파일과 같은 순서로 연결하고 줄바꿈을 추가합니다. 조회 결과만 저장하면 조건에 맞지 않아 표시되지 않은 기록이 누락되므로, 파일에는 등록·수정·삭제가 반영된 전체 기록을 저장합니다.</p>

<h2 id="example-code">4. 전체 예제 코드</h2>

<p><code>records.txt</code>와 같은 폴더에 <code>record_management.py</code>를 만들고 아래 코드를 저장합니다. 터미널의 작업 폴더를 해당 폴더로 지정한 뒤 실행해 보세요. 원본을 보존하기 위해 결과는 <code>updated_records.txt</code>에 저장합니다.</p>

```python
def load_records(filename):
    records = []

    with open(filename, encoding="utf-8-sig") as file:
        for line in file:
            line = line.rstrip("\r\n")
            if not line.strip():
                continue

            number, title, kind, memo = line.split("|", 3)
            records.append({
                "id": number, "title": title,
                "kind": kind, "memo": memo
            })

    return records


def filter_kind(records, kind):
    result = []
    for record in records:
        if kind == "전체" or record["kind"] == kind:
            result.append(record)
    return result


def search_records(records, keyword):
    result = []
    for record in records:
        if not keyword or keyword in record["title"] or keyword in record["memo"]:
            result.append(record)
    return result


def find_record(records, number):
    for record in records:
        if record["id"] == number:
            return record
    return None


def update_memo(records, number, memo):
    record = find_record(records, number)
    if record is None:
        return False

    record["memo"] = memo
    return True


def add_record(records, record):
    if find_record(records, record["id"]) is not None:
        return False

    records.append(record)
    return True


def delete_record(records, number):
    record = find_record(records, number)
    if record is None:
        return False

    records.remove(record)
    return True


def save_records(filename, records):
    with open(filename, "w", encoding="utf-8") as file:
        for record in records:
            line = f'{record["id"]}|{record["title"]}|{record["kind"]}|{record["memo"]}'
            file.write(line + "\n")


def show_records(title, records):
    print(title)
    for record in records:
        print(record["id"], record["title"], record["kind"], record["memo"])


records = load_records("records.txt")
show_records("[전체 목록]", records)

kind = "영상"
keyword = "계주"
show_records("[영상 필터]", filter_kind(records, kind))
show_records("[필터 및 검색]", search_records(filter_kind(records, kind), keyword))

if update_memo(records, "101", "오전 이어달리기 결승"):
    show_records("[수정 후 전체 종류에서 검색]", search_records(records, keyword))

new_record = {"id": "105", "title": "학교 축제", "kind": "사진", "memo": "무대 준비"}
print("등록:", add_record(records, new_record))
print("중복 등록:", add_record(records, new_record))
print("삭제:", delete_record(records, "102"))
print("없는 번호 삭제:", delete_record(records, "999"))

save_records("updated_records.txt", records)
restored_records = load_records("updated_records.txt")
show_records("[저장 후 불러온 목록]", restored_records)
```

<h2 id="example-result">5. 실행 결과 확인하기</h2>

```text
[전체 목록]
101 운동회 영상 오전 계주 결승
102 운동회 영상 오후 응원전
103 운동회 사진 계주 출발선
104 동아리 발표회 영상 밴드부 공연
[영상 필터]
101 운동회 영상 오전 계주 결승
102 운동회 영상 오후 응원전
104 동아리 발표회 영상 밴드부 공연
[필터 및 검색]
101 운동회 영상 오전 계주 결승
[수정 후 전체 종류에서 검색]
103 운동회 사진 계주 출발선
등록: True
중복 등록: False
삭제: True
없는 번호 삭제: False
[저장 후 불러온 목록]
101 운동회 영상 오전 이어달리기 결승
103 운동회 사진 계주 출발선
104 동아리 발표회 영상 밴드부 공연
105 학교 축제 사진 무대 준비
```

<p>101번의 메모를 수정한 뒤 검색어 ‘계주’를 다시 적용하면 103번만 조회됩니다. 중복 등록과 존재하지 않는 자료의 삭제는 <code>False</code>를 반환합니다. 105번 등록과 102번 삭제가 반영된 네 건의 전체 기록을 저장했는지 확인합니다.</p>

<details>
<summary>저장 결과 확인하기 · updated_records.txt</summary>

```text
101|운동회|영상|오전 이어달리기 결승
103|운동회|사진|계주 출발선
104|동아리 발표회|영상|밴드부 공연
105|학교 축제|사진|무대 준비
```

</details>

<a id="5-규칙에-따라-자동으로-분류하기"></a>

<h2 id="classification">6. 필터링과 자동 분류 구별하기</h2>

<p>지금까지는 조건을 만족하는 기록만 골라 조회했습니다. 이와 달리 자동 분류는 각 기록에 정해진 규칙을 적용하여 분류 결과를 결정하는 기능입니다. 예를 들어 방송부에서는 자료의 종류와 메모에 따라 담당 팀을 정할 수 있습니다.</p>

<table align="center">
  <thead><tr><th align="center">순서</th><th align="left">조건</th><th align="left">담당 팀</th></tr></thead>
  <tbody>
    <tr><td align="center">1</td><td>메모에 ‘공연’이 포함된 경우</td><td>공연팀</td></tr>
    <tr><td align="center">2</td><td>종류가 ‘영상’과 일치하는 경우</td><td>편집팀</td></tr>
    <tr><td align="center">3</td><td>종류가 ‘사진’과 일치하는 경우</td><td>사진팀</td></tr>
  </tbody>
</table>

<p>104번은 첫 번째와 두 번째 규칙의 조건을 모두 만족합니다. 조건을 만족하는 첫 번째 규칙을 적용한다면 공연팀으로 분류됩니다. 자동 분류 규칙을 코드로 표현하고 검사하는 방법은 학습자료 05에서 다룹니다. 그 전에 학습자료 04에서 관리 번호를 기준으로 메모와 직접 입력한 분류를 관리하는 방법을 살펴봅니다.</p>

<h2 id="check">확인 문제</h2>

### 01. 필터링과 검색

처음 파일의 촬영 자료 중 종류가 ‘영상’인 자료만 조회하고 있습니다. 이 상태에서 제목이나 메모에 ‘계주’가 포함된 자료를 검색하면 어떤 자료가 나타날까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 101번 운동회

**해설:** 101번과 103번 자료의 메모에는 모두 ‘계주’가 포함되어 있습니다. 하지만 103번 자료의 종류는 ‘사진’이므로 검색 결과에 나타나지 않습니다. 두 조건을 모두 만족하는 자료는 101번뿐입니다.

</details>

### 02. 메모 수정 후 다시 검색하기

101번 자료의 메모를 ‘오전 계주 결승’에서 ‘오전 이어달리기 결승’으로 수정했습니다. 종류 필터를 해제하고 제목이나 메모에 ‘계주’가 포함된 자료를 다시 검색하면 어떤 자료가 나타날까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 103번 운동회

**해설:** 101번 자료의 메모를 수정하면서 ‘계주’라는 문자열이 사라졌습니다. 103번 자료의 메모인 ‘계주 출발선’에는 여전히 ‘계주’가 포함되어 있으므로 검색 결과에 나타납니다. 101번 기록도 전체 목록에는 남아 있으므로 검색 조건을 해제하면 다시 확인할 수 있습니다.

</details>

### 03. 자동 분류 규칙의 우선순위

104번 자료의 종류는 ‘영상’, 메모는 ‘밴드부 공연’입니다. 다음 규칙을 위에서부터 순서대로 검사하고, 조건을 만족하는 첫 번째 규칙을 적용하여 담당 팀을 결정합니다.

1. 메모에 ‘공연’이 포함되면 공연팀
2. 종류가 ‘영상’이면 편집팀
3. 종류가 ‘사진’이면 사진팀

104번 자료는 어떤 규칙의 조건을 만족하며, 최종적으로 어느 팀이 담당하게 될까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 1번과 2번 규칙의 조건을 모두 만족하며, 공연팀이 담당합니다.

**해설:** 메모에 ‘공연’이 포함되어 있고 종류가 ‘영상’이므로 두 규칙의 조건을 모두 만족합니다. 조건을 만족하는 첫 번째 규칙을 적용하므로 공연팀으로 분류됩니다. 2번 규칙을 먼저 검사하도록 순서를 바꾸면 편집팀으로 분류됩니다.

</details>

### 04. 필터링한 목록과 전체 기록 저장하기

105번 자료를 등록하고 아직 102번 자료를 삭제하기 전에는 총 다섯 건의 촬영 기록이 있습니다. 종류가 ‘사진’인 자료(103번, 105번)만 조회한 뒤, 조회 결과만 파일에 저장했습니다. 파일에서 어떤 기록이 빠지며, 다섯 건을 모두 유지하려면 어떤 리스트를 저장해야 할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 101번, 102번, 104번이 빠집니다. 전체 기록을 담은 `records`를 저장해야 합니다.

**해설:** 사진 필터를 적용하면 103번과 105번만 조회됩니다. 이 결과만 파일에 저장하면 나머지 세 건의 기록은 누락됩니다. 프로그램을 다시 실행했을 때 모든 기록을 복원하려면 필터 적용 여부와 관계없이 전체 기록을 담은 리스트를 저장해야 합니다.

</details>

### 05. 조건에 맞는 기록이 없을 때

현재 촬영 기록의 종류는 ‘영상’과 ‘사진’뿐입니다. `filter_kind()` 함수에 다음과 같이 ‘음성’을 인수로 전달하면 어떤 값이 반환될까요?

```python
filter_kind(records, "음성")
```

<details>
<summary>정답 및 해설</summary>

**정답:** 빈 리스트 `[]`

**해설:** 함수는 처음에 빈 리스트 `result`를 만들고, 종류가 일치하는 기록만 추가합니다. ‘음성’에 해당하는 기록이 없으므로 빈 리스트가 그대로 반환됩니다. 프로그램에서는 이 반환값을 이용해 조건에 맞는 기록이 없다는 안내를 표시할 수 있습니다.

</details>

---

<p align="center"><a href="../02-Participant-Records/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../04-File-Metadata/README.md">다음 학습자료 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
