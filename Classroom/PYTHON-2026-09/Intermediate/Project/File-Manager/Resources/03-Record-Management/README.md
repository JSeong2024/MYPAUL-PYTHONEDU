<p align="center"><strong>학습자료 03</strong></p>
<h1 align="center">기록 조회와 관리</h1>
<p align="center"><a href="../../Assignments/03-Lost-and-Found/README.md">과제 03</a></p>

---

학교 방송부에서는 촬영한 자료마다 제목, 종류, 메모를 기록합니다. 그런데 기록이 많아질수록 원하는 자료를 찾거나 수정하기 위해 전체 목록을 하나씩 확인해야 하는 번거로움이 생깁니다.

이번에는 파일에 저장된 촬영 기록을 불러와 목록을 만들고, 원하는 기록을 검색하거나 수정한 뒤 변경된 내용을 다시 저장해 보겠습니다.

## 1. 여러 기록을 리스트로 관리하기

<table align="center">
  <thead><tr><th align="center">자료 번호</th><th align="center">제목</th><th align="center">종류</th><th align="center">메모</th></tr></thead>
  <tbody>
    <tr><td align="center">101</td><td align="center">운동회</td><td align="center">영상</td><td align="center">오전 계주 결승</td></tr>
    <tr><td align="center">102</td><td align="center">운동회</td><td align="center">영상</td><td align="center">오후 응원전</td></tr>
    <tr><td align="center">103</td><td align="center">운동회</td><td align="center">사진</td><td align="center">계주 출발선</td></tr>
    <tr><td align="center">104</td><td align="center">동아리 발표회</td><td align="center">영상</td><td align="center">밴드부 공연</td></tr>
  </tbody>
</table>

하나의 기록에는 자료 번호, 제목, 종류, 메모와 같이 여러 정보가 들어 있습니다. 딕셔너리를 사용하면 이러한 정보를 하나로 묶을 수 있고, 리스트를 사용하면 여러 기록을 함께 관리할 수 있습니다.

```python
records = [
    {"id": "101", "title": "운동회", "kind": "영상", "memo": "오전 계주 결승"},
    {"id": "102", "title": "운동회", "kind": "영상", "memo": "오후 응원전"}
]

print(records[0]["memo"])
```

```text
오전 계주 결승
```

리스트의 인덱스를 이용해 원하는 기록을 가져올 수 있습니다. 하지만 일부 기록만 골라내거나 목록의 순서를 바꾸면 각 기록의 위치도 달라질 수 있습니다. 따라서 제목이 같은 자료를 구별하거나 특정 기록을 수정할 때는 **자료 번호**를 기준으로 찾는 것이 좋습니다.

## 2. 기록 불러오기

실습 폴더에 [records.txt](./records.txt)를 내려받거나 아래 내용으로 파일을 만들어 보세요. 파일의 각 줄에는 자료 한 건의 정보가 들어 있으며, 각 항목은 `|`로 구분합니다. 같은 폴더에 Python 파일을 만들고 다음 코드를 실행해 보겠습니다.

```text
101|운동회|영상|오전 계주 결승
102|운동회|영상|오후 응원전
103|운동회|사진|계주 출발선
104|동아리 발표회|영상|밴드부 공연
```

```python
records = []

with open("records.txt", encoding="utf-8-sig") as file:
    for line in file:
        line = line.strip()
        if not line:
            continue

        number, title, kind, memo = line.split("|", 3)
        record = {
            "id": number,
            "title": title,
            "kind": kind,
            "memo": memo
        }
        records.append(record)

print(len(records))
```

```text
4
```

`split("|", 3)`은 문자열을 `|`를 기준으로 최대 세 번 나누는 메서드입니다. 이렇게 나눈 네 개의 값을 각각의 변수에 저장하고, 딕셔너리로 구성한 기록을 리스트에 추가합니다. 이 예제에서는 자료 번호가 중복되지 않고, 각 줄에 네 개의 항목이 모두 들어 있다고 가정합니다.

이후 실습에서는 위 코드로 불러온 `records`를 사용합니다. 각 예제를 같은 Python 파일에 순서대로 추가하여 실행해 보세요.

## 3. 필터링과 검색

필터링은 여러 기록 중 특정 조건에 맞는 기록만 골라내는 작업입니다. 예를 들어 영상 자료만 보고 싶다면 각 기록의 종류가 ‘영상’인지 확인하면 됩니다.

```python
videos = []

for record in records:
    if record["kind"] == "영상":
        videos.append(record)

for record in videos:
    print(record["id"], record["title"])
```

```text
101 운동회
102 운동회
104 동아리 발표회
```

검색은 검색어를 기준으로 기록을 찾는 작업입니다. 제목이나 메모에 검색어가 포함되어 있는지는 `in`을 사용하여 확인할 수 있습니다.

```python
keyword = "계주"

for record in records:
    if keyword in record["title"] or keyword in record["memo"]:
        print(record["id"], record["memo"])
```

```text
101 오전 계주 결승
103 계주 출발선
```

종류와 검색어를 함께 사용하면 검색 범위를 더욱 좁힐 수 있습니다. 예를 들어 영상 자료 중 제목이나 메모에 ‘계주’가 포함된 자료만 찾아낼 수 있습니다.

<table align="center">
  <thead><tr><th align="center">종류</th><th align="center">검색어</th><th align="center">표시할 자료 번호</th></tr></thead>
  <tbody>
    <tr><td align="center">전체</td><td align="center">없음</td><td align="center">101, 102, 103, 104</td></tr>
    <tr><td align="center">영상</td><td align="center">없음</td><td align="center">101, 102, 104</td></tr>
    <tr><td align="center">영상</td><td align="center">계주</td><td align="center">101</td></tr>
    <tr><td align="center">전체</td><td align="center">계주</td><td align="center">101, 103</td></tr>
  </tbody>
</table>

<p align="center">
  <picture>
    <img src="images/record-filter-and-search.svg" width="100%" alt="전체 기록 네 건에 영상 필터와 계주 검색어를 함께 적용하는 과정">
  </picture>
</p>

종류가 ‘영상’이면서 검색어도 포함되어 있어야 하므로 두 조건을 `and`로 연결합니다. 검색어는 제목과 메모 중 어느 한 곳에만 포함되어 있어도 되므로 괄호 안에서는 `or`를 사용합니다.

```python
for record in records:
    if record["kind"] == "영상" and (
        keyword in record["title"] or keyword in record["memo"]
    ):
        print(record["id"])
```

```text
101
```

검색어는 그대로 유지하고 종류 필터만 해제하면 103번 자료도 검색 결과에 나타납니다. 필터링과 검색은 조건에 맞는 기록만 보여 주는 작업이므로, 기존 기록이 삭제되는 것은 아닙니다. 검색 결과를 별도의 리스트로 관리하면 전체 기록을 유지하면서 조건을 바꿀 수 있습니다.

## 4. 선택한 기록 수정하기

검색 결과에 나타난 101번 자료의 메모를 수정해 보겠습니다.

```python
for record in records:
    if record["id"] == "101":
        record["memo"] = "오전 이어달리기 결승"
        break
```

자료 번호가 `101`인 기록만 찾아 메모를 수정하므로, 제목이 같은 102번 자료의 메모는 그대로 유지됩니다. 이제 ‘계주’라는 검색어로 전체 목록을 다시 검색하면 103번 자료만 나타납니다.

이번에는 새로운 기록도 하나 추가해 보겠습니다.

```python
records.append({
    "id": "105",
    "title": "학교 축제",
    "kind": "사진",
    "memo": "무대 준비"
})

print(len(records))
```

```text
5
```

필터링한 리스트에 기존 딕셔너리를 그대로 추가하면, 두 리스트는 같은 딕셔너리를 참조합니다. 따라서 필터링한 리스트에 담긴 딕셔너리의 메모를 수정해도 전체 기록에 해당 변경 내용이 반영됩니다.

## 5. 규칙에 따라 자동으로 분류하기

방송부에서는 촬영 자료의 종류와 메모를 기준으로 자료를 검토할 담당 팀을 정합니다. 이번에는 아래 규칙을 위에서부터 순서대로 검사하고, **처음 일치한 규칙을 적용하여 담당 팀을 결정한다**고 가정해 보겠습니다.

<table align="center">
  <thead><tr><th align="center">순서</th><th align="center">검사 조건</th><th align="center">담당 팀</th></tr></thead>
  <tbody>
    <tr><td align="center">1</td><td align="center">메모에 <code>공연</code>이 포함된 경우</td><td align="center">공연팀</td></tr>
    <tr><td align="center">2</td><td align="center">종류가 <code>영상</code>과 일치하는 경우</td><td align="center">편집팀</td></tr>
    <tr><td align="center">3</td><td align="center">종류가 <code>사진</code>과 일치하는 경우</td><td align="center">사진팀</td></tr>
  </tbody>
</table>

104번 자료는 첫 번째와 두 번째 규칙의 조건에 모두 맞습니다. 그렇다면 두 번째 규칙을 먼저 검사하도록 순서를 바꾸면 담당 팀은 어떻게 달라질까요?

어느 규칙의 조건에도 맞지 않는 경우에는 ‘미분류’로 표시할 수 있습니다. 또한 담당 팀을 직접 정한 경우에는 자동 분류보다 직접 정한 값을 우선 적용할 수도 있습니다.

필터링은 조건에 맞는 기록만 골라 보여 주는 작업이고, 자동 분류는 정해진 규칙에 따라 각 기록의 분류를 결정하는 작업입니다. 여러 규칙의 조건에 동시에 맞는 기록이 있을 수 있으므로 규칙을 적용할 순서를 정해야 합니다.

## 6. 변경된 기록 저장하기

지금까지 추가하거나 수정한 전체 기록을 새로운 파일인 `updated_records.txt`에 저장해 보겠습니다.

여기서 주의할 점은 화면에 검색 결과만 표시되어 있더라도 파일에는 전체 기록을 저장해야 한다는 것입니다. 검색 결과만 저장하면 화면에 표시되지 않은 기록이 누락될 수 있습니다. 따라서 전체 기록을 담고 있는 `records`를 저장합니다.

```python
with open("updated_records.txt", "w", encoding="utf-8") as file:
    for record in records:
        line = f'{record["id"]}|{record["title"]}|{record["kind"]}|{record["memo"]}'
        file.write(line + "\n")
```

<details>
<summary>저장 결과 확인하기 · updated_records.txt</summary>

```text
101|운동회|영상|오전 이어달리기 결승
102|운동회|영상|오후 응원전
103|운동회|사진|계주 출발선
104|동아리 발표회|영상|밴드부 공연
105|학교 축제|사진|무대 준비
```

</details>

「2. 기록 불러오기」의 Python 코드를 새 Python 파일에 복사한 뒤, `open()`에 전달하는 파일명을 `updated_records.txt`로 바꾸어 실행해 보세요. 다섯 건의 기록을 불러오는지 확인하고, `print(records[0]["memo"])`를 추가하여 101번 자료의 수정된 메모도 확인해 보세요.

## 7. 기능을 함수로 나누기

지금까지 작성한 코드에는 기록 불러오기, 필터링, 검색, 수정, 저장 등 여러 기능이 포함되어 있습니다. 각 기능을 함수로 나누면 필요한 기능을 반복해서 사용할 수 있으며, 프로그램의 구조도 쉽게 파악할 수 있습니다.

이번에는 촬영 자료의 종류를 기준으로 조건에 맞는 기록을 찾아 리스트로 반환하는 함수를 만들어 보겠습니다.

```python
def filter_kind(records, kind):
    result = []

    for record in records:
        if kind == "전체" or record["kind"] == kind:
            result.append(record)

    return result


photos = filter_kind(records, "사진")
print(len(photos))
```

```text
2
```

함수가 반환한 리스트를 출력하거나 다른 검색에 사용할 수 있습니다. 같은 방식으로 기록 불러오기, 검색, 수정, 저장 기능도 각각의 함수로 나누어 보세요.

## 확인 문제

### 01. 필터링과 검색

촬영 자료 중 종류가 ‘영상’인 자료만 화면에 표시하고 있습니다. 이 상태에서 제목이나 메모에 ‘계주’가 포함된 자료를 검색하면 어떤 자료가 나타날까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 101번 운동회

**해설:** 101번과 103번 자료의 메모에는 모두 ‘계주’가 포함되어 있습니다. 하지만 103번 자료의 종류는 ‘사진’이므로 검색 결과에 나타나지 않습니다. 두 조건에 모두 맞는 자료는 101번뿐입니다.

</details>

### 02. 메모 수정 후 다시 검색하기

101번 자료의 메모를 ‘오전 계주 결승’에서 ‘오전 이어달리기 결승’으로 수정했습니다. 종류 필터를 해제하고 제목이나 메모에 ‘계주’가 포함된 자료를 다시 검색하면 어떤 자료가 나타날까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 103번 운동회

**해설:** 101번 자료의 메모를 수정하면서 ‘계주’라는 문자열이 사라졌습니다. 103번 자료의 메모인 ‘계주 출발선’에는 여전히 ‘계주’가 포함되어 있으므로 검색 결과에 나타납니다. 101번 기록도 전체 목록에는 남아 있으므로 검색 조건을 해제하면 다시 확인할 수 있습니다.

</details>

### 03. 자동 분류 규칙의 우선순위

104번 자료의 종류는 ‘영상’, 메모는 ‘밴드부 공연’입니다. 다음 규칙을 위에서부터 순서대로 검사하고, 처음 일치한 규칙을 적용하여 담당 팀을 결정합니다.

1. 메모에 ‘공연’이 포함되면 공연팀
2. 종류가 ‘영상’이면 편집팀
3. 종류가 ‘사진’이면 사진팀

104번 자료는 어떤 규칙의 조건에 맞으며, 최종적으로 어느 팀이 담당하게 될까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 1번과 2번 규칙의 조건에 모두 맞으며, 공연팀이 담당합니다.

**해설:** 메모에 ‘공연’이 포함되어 있고 종류가 ‘영상’이므로 두 규칙의 조건에 모두 맞습니다. 처음 일치한 규칙을 적용하므로 공연팀으로 분류됩니다. 2번 규칙을 먼저 검사하도록 순서를 바꾸면 편집팀으로 분류됩니다.

</details>

### 04. 필터링한 목록과 전체 기록 저장하기

101번부터 105번까지 총 다섯 건의 촬영 기록이 있습니다. 종류가 ‘사진’인 자료(103번, 105번)만 화면에 표시한 뒤, 화면에 표시된 기록만 파일에 저장했습니다. 파일에서 어떤 기록이 빠지며, 다섯 건을 모두 유지하려면 어떤 리스트를 저장해야 할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 101번, 102번, 104번이 빠집니다. 전체 기록을 담은 `records`를 저장해야 합니다.

**해설:** 사진 필터를 적용하면 화면에는 103번과 105번만 표시됩니다. 이 결과만 파일에 저장하면 나머지 세 건의 기록은 누락됩니다. 프로그램을 다시 실행했을 때 모든 기록을 복원하려면 필터 적용 여부와 관계없이 전체 기록을 담은 리스트를 저장해야 합니다.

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
