# 파일 정보와 데이터 처리

<p align="center"><a href="./README.md">← Week 10</a> &nbsp;│&nbsp; <a href="./PySide6_Guide.md">PySide6 Guide →</a></p>

파일을 수집한 뒤에는 필요한 정보를 기록하고, 원하는 조건에 맞는 파일만 찾아낼 수 있어야 합니다.

## 1. 파일 정보를 기록하기

파일마다 이름, 확장자, 경로 등 여러 정보를 함께 보관합니다. 아래는 파일 정보 한 건을 딕셔너리로 표현한 예입니다.

```python
from pathlib import Path

root = Path("sample_files")
path = root / "국어/발표자료.PDF"

item = {
    "name": path.name,
    "extension": path.suffix.lower(),
    "location": path.relative_to(root).as_posix()
}

print(item)
```

```text
{'name': '발표자료.PDF', 'extension': '.pdf', 'location': '국어/발표자료.PDF'}
```

여러 건을 관리할 때에는 리스트에 딕셔너리를 담거나 고유한 값을 키로 사용하는 딕셔너리를 구성할 수 있습니다. 어떤 구조를 선택할지는 조회와 수정 방법을 고려하여 결정합니다.

## 2. 검색과 필터링

도서관의 자료 목록에서 제목에 특정 단어가 들어간 자료를 찾고, 종류를 선택하는 상황을 살펴봅니다.

```python
records = [
    {"title": "과학 이야기", "kind": "도서"},
    {"title": "과학 실험", "kind": "영상"},
    {"title": "여행 이야기", "kind": "도서"}
]

keyword = "과학"

for record in records:
    if keyword in record["title"]:
        print(record["title"])
```

```text
과학 이야기
과학 실험
```

검색은 입력한 단어가 포함되어 있는지 확인하는 동작입니다. 필터링은 지정한 조건을 만족하는 항목만 선택하는 동작입니다.

### 2.1 두 조건 함께 적용하기

```python
for record in records:
    if "과학" in record["title"] and record["kind"] == "도서":
        print(record["title"])
```

```text
과학 이야기
```

<table align="center">
<thead><tr><th>조건</th><th>조회 결과</th></tr></thead>
<tbody>
<tr><td>제목에 과학 포함</td><td>과학 이야기, 과학 실험</td></tr>
<tr><td>종류가 도서</td><td>과학 이야기, 여행 이야기</td></tr>
<tr><td>두 조건 모두 만족 (and)</td><td>과학 이야기</td></tr>
<tr><td>두 조건 중 하나 이상 만족 (or)</td><td>과학 이야기, 과학 실험, 여행 이야기</td></tr>
</tbody>
</table>

### 2.2 입력값 정리하기

```python
keyword = "  PDF  "
extension = ".pdf"

print(keyword.strip().lower())
print(extension.lstrip(".") == keyword.strip().lower())
```

```text
pdf
True
```

검색어의 앞뒤 공백을 제거하고 영문 대소문자 차이를 없애면 입력 방식에 따른 검색 실패를 줄일 수 있습니다. 확장자에 점을 포함할지 여부도 통일해야 합니다.

## 3. 전체 목록과 조회 결과

검색 결과가 두 건이라고 해서 원래 목록에서도 다른 자료를 제거할 필요는 없습니다. 검색 조건을 해제하면 전체 목록이 다시 나타나야 합니다.

```python
def select_books(records):
    result = []

    for record in records:
        if record["kind"] == "도서":
            result.append(record)

    return result

books = select_books(records)

print(len(records))
print(len(books))
```

```text
3
2
```

함수는 조회 결과를 반환하고, 화면에 표시하는 작업은 별도로 처리합니다. 예제의 조회 결과에는 원본 딕셔너리가 들어 있으므로, 조회 결과 안의 값을 직접 수정하면 원본에도 반영될 수 있습니다.

## LAB 10.2. 파일 검색 및 필터링

LAB 10.1에서 수집한 파일 정보를 활용하여 조건에 맞는 파일을 조회하세요.

1. 파일 이름, 확장자, 경로를 한 건의 기록으로 관리합니다.
2. 파일 이름 또는 메모에 검색어가 포함되어 있으면 조회합니다. 메모 편집 기능은 구현하지 않아도 됩니다. 아래 예시 메모를 미리 지정하세요.
3. 확장자를 선택하면 해당 확장자의 파일만 표시합니다. 확장자 조건을 지정하지 않으면 모든 확장자를 대상으로 합니다.
4. 검색어와 확장자 조건을 함께 지정하면 두 조건을 모두 만족하는 파일만 표시합니다.
5. 조건을 해제하면 수집한 전체 목록으로 돌아갑니다. 검색 결과가 없으면 그 사실을 안내하세요.

<table align="center">
<thead><tr><th>파일</th><th>실습용 메모</th></tr></thead>
<tbody>
<tr><td>국어/안내.txt</td><td>발표 안내</td></tr>
<tr><td>과학/안내.txt</td><td>실험 안내</td></tr>
<tr><td>국어/발표자료.PDF</td><td>발표 준비</td></tr>
</tbody>
</table>

나머지 파일의 메모는 빈 문자열로 처리합니다.

### 실행 점검

| 검색어 | 확장자 | 기대 결과 |
|:---:|:---:|:---|
| 없음 | 전체 | 6건 |
| 안내 | 전체 | 안내.txt 2건 |
| 발표 | 전체 | 국어/안내.txt, 국어/발표자료.PDF |
| 발표 | .txt | 국어/안내.txt |
| 없음 | .pdf | 국어/발표자료.PDF |
| 없음 | 확장자 없음 | README |
| 없는단어 | 전체 | 0건 |
| 초기화 | 전체 | 6건 |

## 확인 문제

### 문제 1.

검색어가 `과학`이고 자료 종류가 도서일 때, 두 조건을 모두 만족하는 자료는 몇 건일까요? 2절의 도서관 목록을 기준으로 답하세요.

<details>
<summary>정답 및 해설</summary>

**정답:** 1건(과학 이야기)

**해설:** 과학 실험은 제목 조건을 만족하지만 종류가 영상입니다. 여행 이야기는 도서이지만 제목에 검색어가 없습니다.

</details>

### 문제 2.

파일의 확장자가 `.PDF`일 때 `.pdf` 조건과 비교하면 바로 일치할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 일치하지 않습니다.

**해설:** 문자열 비교는 대소문자를 구별합니다. 비교하기 전에 양쪽을 소문자로 통일하면 같은 확장자로 처리할 수 있습니다.

</details>

### 문제 3.

수집한 파일이 6개였는데 검색 결과가 2개라면, 조건을 해제했을 때 몇 개가 표시되어야 할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 6개

**해설:** 검색과 필터링은 조회 범위를 변경하는 기능입니다. 전체 목록을 유지하고 조건에 따라 조회 결과를 새로 구성해야 합니다.

</details>

---

<p align="center"><a href="./File_System.md">← 이전</a> &nbsp;·&nbsp; <a href="./README.md">Week 10</a> &nbsp;·&nbsp; <a href="./PySide6_Guide.md">다음 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
