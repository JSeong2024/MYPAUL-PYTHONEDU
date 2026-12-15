<p align="center"><strong>학습자료 03</strong></p>
<h1 align="center">데이터의 조회와 관리</h1>
<p align="center"><a href="../../Assignments/03-Lost-and-Found/README.md">과제 03</a></p>

---

학교 방송부에서는 촬영 자료마다 제목, 종류, 메모를 기록합니다. 기록이 많아지면 원하는 자료를 찾거나 수정하기 위해 전체 명단을 하나씩 살펴봐야 합니다.

이번에는 촬영 기록을 읽어 목록을 만들고, 필요한 기록을 찾은 뒤 변경된 내용을 저장해 봅니다.

## 1. 여러 기록 관리하기

<table align="center">
  <thead><tr><th align="center">자료 번호</th><th align="center">제목</th><th align="center">종류</th><th align="center">메모</th></tr></thead>
  <tbody>
    <tr><td align="center">101</td><td align="center">운동회</td><td align="center">영상</td><td align="center">오전 계주 결승</td></tr>
    <tr><td align="center">102</td><td align="center">운동회</td><td align="center">영상</td><td align="center">오후 응원전</td></tr>
    <tr><td align="center">103</td><td align="center">운동회</td><td align="center">사진</td><td align="center">계주 출발선</td></tr>
    <tr><td align="center">104</td><td align="center">동아리 발표회</td><td align="center">영상</td><td align="center">밴드부 공연</td></tr>
  </tbody>
</table>

하나의 기록은 여러 항목으로 이루어져 있습니다. 딕셔너리로 한 건의 정보를 묶고, 리스트에 여러 건을 담을 수 있습니다.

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

리스트의 위치로 기록을 꺼낼 수 있지만, 목록을 좁히거나 순서를 바꾸면 위치도 달라질 수 있습니다. 자료 번호는 같은 제목의 기록을 구별할 때 사용합니다.

## 2. 기록 불러오기

실습 폴더에 [records.txt](./records.txt)를 내려받거나 아래 내용으로 파일을 만드세요. 같은 폴더에 Python 파일을 만들고 실행합니다. 각 줄은 자료 한 건이며, 항목은 `|`로 구분합니다.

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

`split("|", 3)`은 구분자를 기준으로 최대 세 번 나눕니다. 네 개의 값이 각각의 변수에 저장되고, 딕셔너리로 구성한 기록이 리스트에 추가됩니다. 이 예제의 입력 파일은 자료 번호가 중복되지 않고 각 줄에 네 항목이 있다는 전제로 작성했습니다.

다음 실습부터는 위 코드에서 불러온 `records`를 사용합니다. 각 예제를 순서대로 같은 Python 파일에 추가하여 실행하세요.

## 3. 필터링과 검색

필터링은 정해진 조건에 맞는 기록만 골라내는 작업입니다. 예를 들어 영상에 해당하는 자료만 보고 싶다면 종류를 비교합니다.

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

검색은 사용자가 입력한 문자열을 기준으로 기록을 찾는 작업입니다. 제목이나 메모에 검색어가 포함되어 있는지 `in`으로 확인할 수 있습니다.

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

종류 필터와 검색어를 함께 사용하면 영상 중에서도 계주 장면이 포함된 자료를 찾아낼 수 있습니다.

<table align="center">
  <thead><tr><th align="center">종류</th><th align="center">검색어</th><th align="center">표시할 자료 번호</th></tr></thead>
  <tbody>
    <tr><td align="center">전체</td><td align="center">없음</td><td align="center">101, 102, 103, 104</td></tr>
    <tr><td align="center">영상</td><td align="center">없음</td><td align="center">101, 102, 104</td></tr>
    <tr><td align="center">영상</td><td align="center">계주</td><td align="center">101</td></tr>
    <tr><td align="center">전체</td><td align="center">계주</td><td align="center">101, 103</td></tr>
  </tbody>
</table>

두 조건을 모두 만족해야 하므로 `and`로 연결합니다. 검색 대상은 제목 또는 메모이므로 괄호 안에서 `or`로 비교합니다.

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

필터를 해제했을 때 103번이 다시 나타나는 이유를 생각해 보세요. 조회 결과를 별도의 목록으로 만들면 전체 기록을 유지하면서 조건을 바꿀 수 있습니다.

## 4. 선택한 기록 수정하기

조회 결과에서 101번 자료를 선택하고 메모를 변경해 봅니다.

```python
for record in records:
    if record["id"] == "101":
        record["memo"] = "오전 이어달리기 결승"
        break
```

같은 제목인 102번 자료의 메모는 그대로 남습니다. 이제 이전 검색어인 `계주`로 전체 목록을 다시 검색하면 103번만 나타납니다.

새로운 기록도 하나 추가해 보세요.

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

리스트에 담긴 딕셔너리를 수정하면 저장할 전체 기록에도 그 변경 내용이 반영됩니다. 필터링한 목록에 같은 딕셔너리를 담았을 때도 해당 딕셔너리를 함께 참조하므로 수정 대상에 주의해야 합니다.

## 5. 조건에 따른 자동 분류

방송부는 촬영 종류와 메모에 따라 자료를 검토할 담당 팀을 정합니다. 아래 규칙을 위에서부터 차례로 확인하고, 처음 만족한 규칙의 담당 팀을 지정한다고 가정해 봅시다.

<table align="center">
  <thead><tr><th align="center">순서</th><th align="center">조건</th><th align="center">담당 팀</th></tr></thead>
  <tbody>
    <tr><td align="center">1</td><td align="center">메모에 '공연' 포함</td><td align="center">공연팀</td></tr>
    <tr><td align="center">2</td><td align="center">종류가 '영상'</td><td align="center">편집팀</td></tr>
    <tr><td align="center">3</td><td align="center">종류가 '사진'</td><td align="center">사진팀</td></tr>
  </tbody>
</table>

104번 자료는 첫 번째와 두 번째 조건을 모두 만족합니다. 2번 규칙을 먼저 적용하면 담당 팀은 어떻게 달라질까요? 모든 규칙과 일치하지 않는 자료는 어떻게 표시할까요? 이미 사람이 직접 담당 팀을 지정했다면 자동으로 덮어쓰지 않도록 약속할 수도 있습니다.

필터링은 조건에 맞는 기록을 골라 보여 주고, 자동 분류는 정해진 규칙에 따라 기록에 분류 정보를 부여합니다. 여러 규칙이 동시에 일치할 때에는 일관된 적용 순서를 정해야 합니다.

## 6. 변경된 기록 저장하기

전체 목록을 새로운 파일 `updated_records.txt`에 저장합니다. 검색 결과만 보이는 상황에서도 저장 대상은 전체 기록인 `records`입니다.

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

2절의 읽기 코드만 새 Python 파일에 복사한 후 파일명을 `updated_records.txt`로 바꾸어 실행해 보세요. 다섯 건이 불러와지며, 101번의 메모가 수정되어 있는지 확인합니다.

## 7. 기능별로 함수 구성하기

조건에 맞는 기록을 골라내는 부분은 함수로 작성할 수 있습니다. 이번에는 종류에 따라 조회 결과를 반환하는 함수만 만들어 봅시다.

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

함수가 반환한 목록을 출력하거나 다른 검색의 입력으로 사용할 수 있습니다. 같은 방식으로 읽기, 검색, 기록 변경, 저장에 필요한 기능을 나누어 구성해 보세요.

## 확인 문제

### 01. 필터링과 검색

촬영 자료 목록에서 종류가 '영상'인 자료만 표시한 상태입니다. 제목 또는 메모에 '계주'가 포함된 자료를 검색하면 어느 자료가 나타날까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 101번 운동회

**해설:** 101번과 103번 자료의 메모에는 모두 '계주'가 포함되어 있습니다. 그러나 103번의 종류는 '사진'입니다. 종류가 '영상'이고 제목 또는 메모에 '계주'가 포함된다는 두 조건을 모두 만족하는 자료는 101번뿐입니다.

</details>

### 02. 메모 수정 후 다시 검색하기

101번 자료의 메모를 '오전 계주 결승'에서 '오전 이어달리기 결승'으로 변경했습니다. 종류 필터를 해제한 상태에서 제목 또는 메모에 '계주'가 포함된 자료를 다시 검색하면 어느 자료가 나타날까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 103번 운동회

**해설:** 101번의 메모가 변경되면서 '계주'라는 문자열이 사라졌습니다. 103번의 메모인 '계주 출발선'에는 여전히 '계주'가 포함되어 있으므로 검색 결과에 나타납니다. 101번 기록도 전체 목록에 남아 있으며, 검색 조건을 해제하면 다시 확인할 수 있습니다.

</details>

### 03. 자동 분류 규칙의 우선순위

104번 자료의 종류는 '영상', 메모는 '밴드부 공연'입니다. 다음 규칙을 위에서부터 차례로 확인하고 처음 만족한 규칙의 담당 팀을 지정합니다.

1. 메모에 '공연'이 포함되면 공연팀
2. 종류가 '영상'이면 편집팀
3. 종류가 '사진'이면 사진팀

104번 자료는 어떤 규칙을 만족하며, 최종적으로 어느 팀이 담당할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 1번과 2번 규칙을 만족하며, 공연팀이 담당합니다.

**해설:** 메모에 '공연'이 포함되어 있고 종류가 '영상'이므로 두 규칙에 모두 해당합니다. 첫 번째로 만족한 규칙을 적용하기로 했기 때문에 공연팀으로 분류됩니다. 2번 규칙을 가장 먼저 확인하도록 순서를 바꾸면 편집팀으로 분류됩니다.

</details>

### 04. 필터링한 목록과 전체 기록 저장하기

101번부터 105번까지 총 다섯 건의 촬영 기록이 있습니다. 종류가 '사진'인 자료(103번, 105번)만 화면에 표시하도록 필터를 적용한 후, 화면에 표시된 기록만 파일에 저장했습니다. 저장된 파일에는 어떤 기록이 빠지며, 다섯 건을 모두 보존하려면 어떤 목록을 저장해야 할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 101번, 102번, 104번이 빠집니다. 전체 기록을 담은 `records`를 저장해야 합니다.

**해설:** 사진 필터를 적용하면 화면에는 103번과 105번만 표시됩니다. 이 조회 결과만 파일에 기록하면 나머지 세 건의 정보가 저장되지 않습니다. 프로그램을 다시 실행했을 때 모든 기록을 복원하려면 필터 적용 여부와 관계없이 전체 목록을 저장해야 합니다.

</details>

### 05. 조건에 맞는 기록이 없을 때

현재 촬영 기록의 종류는 '영상'과 '사진'뿐입니다. 지정한 종류와 일치하는 기록을 리스트에 담아 반환하는 `filter_kind()` 함수에 다음과 같이 인수를 전달하면 어떤 값이 반환될까요?

```python
filter_kind(records, "음성")
```

<details>
<summary>정답 및 해설</summary>

**정답:** 빈 리스트 `[]`

**해설:** 함수는 처음에 빈 리스트 `result`를 만들고, 종류가 일치하는 기록만 추가합니다. '음성'에 해당하는 기록이 없으므로 빈 리스트가 그대로 반환됩니다. 프로그램에서는 이 반환값을 이용해 검색 결과가 없다는 안내를 표시할 수 있습니다.

</details>

---

<p align="center"><a href="../02-Participant-Records/README.md">← 이전 학습자료</a> &nbsp;│&nbsp; <a href="../04-File-Metadata/README.md">다음 학습자료 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
