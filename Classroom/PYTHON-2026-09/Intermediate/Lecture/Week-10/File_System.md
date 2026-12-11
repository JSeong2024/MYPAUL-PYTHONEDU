# 파일 시스템과 경로

<p align="center"><a href="./README.md">← Week 10</a> &nbsp;│&nbsp; <a href="./Data_Processing.md">Data Processing →</a></p>

파일 탐색기를 열면 폴더 안의 파일과 하위 폴더를 확인할 수 있습니다. Python에서도 지정한 폴더에 어떤 항목이 있는지 조사하고, 파일의 이름과 저장 위치를 수집할 수 있습니다.

## 1. 실습 폴더 준비

[실습 파일](./practice/sample_files/)을 복사한 뒤, `practice` 폴더를 작업 디렉터리로 열어 주세요.

```text
practice/
└── sample_files/
    ├── 국어/
    │   ├── 안내.txt
    │   └── 발표자료.PDF
    ├── 과학/
    │   ├── 안내.txt
    │   └── 실험결과.csv
    ├── 사진/
    │   └── 풍경.png
    └── README
```

`발표자료.PDF`와 `풍경.png`는 파일 이름과 확장자를 확인하기 위해 준비한 빈 파일입니다. 이번 실습에서는 파일 내부 내용을 읽을 필요가 없습니다.

## 2. 경로에서 정보 얻기

Week 09에서 사용한 `pathlib.Path`를 이용하여 경로를 다룹니다.

```python
from pathlib import Path

path = Path("sample_files/국어/발표자료.PDF")

print(path.name)
print(path.stem)
print(path.suffix)
print(path.parent)
```

**실행 결과**

```text
발표자료.PDF
발표자료
.PDF
sample_files/국어
```

Windows에서는 경로의 구분 기호가 역슬래시(`\`)로 표시될 수 있습니다.

<table align="center">
  <thead><tr><th>속성 및 메서드</th><th>역할</th></tr></thead>
  <tbody>
    <tr><td><code>name</code></td><td>확장자를 포함한 파일 이름</td></tr>
    <tr><td><code>stem</code></td><td>마지막 확장자를 제외한 이름</td></tr>
    <tr><td><code>suffix</code></td><td>마지막 확장자. 확장자가 없으면 빈 문자열</td></tr>
    <tr><td><code>parent</code></td><td>바로 위 폴더의 경로</td></tr>
    <tr><td><code>resolve()</code></td><td>절대 경로로 변환</td></tr>
    <tr><td><code>relative_to(base)</code></td><td>기준 경로를 기준으로 상대 경로 계산</td></tr>
    <tr><td><code>is_file()</code></td><td>파일인지 확인</td></tr>
    <tr><td><code>is_dir()</code></td><td>폴더인지 확인</td></tr>
  </tbody>
</table>

`path.name`을 사용하는 것과 달리 `is_file()`이나 `is_dir()`은 실제 파일 시스템 상태를 확인합니다.

### 2.1 같은 이름의 파일 구별하기

```python
from pathlib import Path

a = Path("sample_files/국어/안내.txt")
b = Path("sample_files/과학/안내.txt")

print(a.name == b.name)
print(a.resolve() == b.resolve())
```

```text
True
False
```

이름이 같아도 실제 위치가 다르면 서로 다른 파일입니다. 파일을 관리할 때에는 파일 이름으로 조회하더라도 경로 등의 고유 식별 정보를 함께 보관해야 합니다. 절대 경로는 환경에 따라 달라질 수 있으므로 상대 경로를 사용한다면 어느 폴더를 기준으로 하는지도 함께 관리해야 합니다.

## 3. 폴더 탐색

### 3.1 바로 아래 항목 조회

```python
from pathlib import Path

root = Path("sample_files")

for path in sorted(root.iterdir()):
    if path.is_file():
        print("파일", path.name)
    elif path.is_dir():
        print("폴더", path.name)
```

이 코드는 `sample_files` 바로 아래의 파일과 폴더만 확인합니다. 폴더 안에 또 다른 파일이 있어도 자동으로 찾아보지는 않습니다.

### 3.2 하위 폴더까지 조회

`rglob()`은 지정한 경로 아래에서 패턴과 일치하는 항목을 재귀적으로 탐색합니다. `*`는 모든 이름과 일치하는 패턴입니다.

```python
from pathlib import Path

root = Path("sample_files")

for path in sorted(root.rglob("*")):
    if path.is_file():
        print(path.relative_to(root).as_posix())
```

**실행 결과**

```text
README
과학/실험결과.csv
과학/안내.txt
국어/발표자료.PDF
국어/안내.txt
사진/풍경.png
```

환경에 따라 정렬 순서가 달라질 수 있습니다. `as_posix()`를 사용하면 예시처럼 경로 구분 기호가 슬래시로 표시됩니다. 폴더도 탐색 대상이 될 수 있으므로 `is_file()`로 파일만 골라냅니다.

### 3.3 탐색 범위와 상한

파일을 수천 개씩 수집하면 프로그램의 응답이 느려질 수 있습니다. 수집할 최대 파일 수를 정하고, 한 건씩 수집하면서 상한을 확인해야 합니다.

```python
numbers = [10, 20, 30, 40, 50]
limit = 3
result = []

for number in numbers:
    result.append(number)

    if len(result) >= limit:
        break

print(result)
```

```text
[10, 20, 30]
```

위 예제와 같은 방식으로 파일 탐색 반복 중에 수집 건수를 확인할 수 있습니다. `sorted()`나 `list()`로 모든 탐색 결과를 먼저 가져온 뒤 일부를 선택하면 실제 수집 과정에서 상한을 적용하는 목적에 맞지 않습니다.

### 3.4 접근 실패와 연결된 폴더

실제 폴더에는 읽을 수 없는 위치도 포함될 수 있습니다. 오류가 발생하면 안내하고, 가능한 경우 다른 폴더의 탐색을 이어갑니다.

```python
from pathlib import Path

folder = Path("sample_files")

try:
    for path in folder.iterdir():
        print(path.name)
except OSError as error:
    print("폴더를 읽을 수 없습니다.", error)
```

프로젝트에서는 심볼릭 링크와 Windows 정션을 따라가지 않도록 탐색 방법을 선택해야 합니다. Python 3.12 이상에서는 `Path.is_symlink()`와 `Path.is_junction()`으로 연결 여부를 확인할 수 있습니다.

`os.walk()`는 폴더별로 현재 위치, 하위 폴더 이름 목록, 파일 이름 목록을 반환합니다.

```python
import os

for current, dirs, files in os.walk("sample_files", topdown=True, followlinks=False):
    print(current, dirs, files)
```

하위 폴더를 직접 제어해야 할 때에는 `os.walk()`의 폴더 목록을 활용할 수 있습니다. `topdown=True`일 때 `dirs` 목록에서 탐색하지 않을 이름을 제외하면 해당 폴더 아래로 내려가지 않습니다. 새 리스트를 변수에 대입하는 대신 `dirs.remove()` 또는 슬라이스 대입으로 기존 목록을 수정해야 합니다. `followlinks=False`를 지정하고 정션도 별도로 제외하세요. 파일을 가리키는 심볼릭 링크 역시 수집 대상에서 제외합니다. 오류를 안내해야 한다면 `onerror`에 오류 처리 함수를 전달할 수 있습니다.

> 이번 실습에서는 제공된 폴더만 탐색합니다. 실제 파일을 이동하거나 이름을 변경하거나 삭제하는 기능은 필요하지 않습니다.

## LAB 10.1. 폴더 속 파일 정보 수집하기

지정한 폴더와 하위 폴더에 있는 파일을 찾아 파일 이름, 확장자, 상대 경로를 출력하는 프로그램을 작성하세요.

1. 탐색할 폴더와 최대 수집 파일 수를 설정합니다. 최대 파일 수는 양의 정수만 허용하세요.
2. 폴더인지 확인한 뒤 내부 파일을 수집합니다.
3. 각 파일의 이름, 확장자, 상대 경로를 표시합니다. 확장자는 소문자로 통일하고 확장자가 없는 파일도 출력하세요.
4. 최대 파일 수에 도달하면 수집을 중단하고 일부 파일만 표시되었을 수 있음을 안내하세요.
5. 접근 불가능한 폴더나 존재하지 않는 경로는 오류 메시지로 안내하세요. 연결된 폴더를 따라 탐색 범위가 넓어지지 않도록 하세요.

### 실행 점검

<table align="center">
  <thead><tr><th>입력 및 상황</th><th>기대 결과</th></tr></thead>
  <tbody>
    <tr><td><code>sample_files</code>, 최대 20개</td><td>파일 6개 수집</td></tr>
    <tr><td><code>sample_files</code>, 최대 3개</td><td>파일 3개 수집, 상한 안내</td></tr>
    <tr><td>같은 이름인 안내.txt</td><td>서로 다른 경로의 두 파일이 각각 표시됨</td></tr>
    <tr><td>빈 폴더</td><td>파일 0개</td></tr>
    <tr><td>존재하지 않는 폴더 또는 최대 0개</td><td>실패 이유를 안내하고 탐색하지 않음</td></tr>
  </tbody>
</table>

## 확인 문제

### 문제 1.

`Path("sample_files").iterdir()`를 사용하고 파일만 출력하면 몇 개의 파일이 표시될까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 1개(README)

**해설:** 국어, 과학, 사진은 바로 아래 폴더입니다. 각 폴더 안의 파일은 하위 폴더를 추가로 탐색해야 얻을 수 있습니다.

</details>

### 문제 2.

국어 폴더와 과학 폴더의 안내.txt를 하나의 딕셔너리에 저장하면서 파일 이름을 키로 사용하면 어떤 문제가 발생할까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 두 파일을 서로 다른 기록으로 구별할 수 없습니다.

**해설:** 딕셔너리에서 같은 키에 새로운 값을 저장하면 기존 값이 변경됩니다. 파일의 절대 경로나 루트 폴더와 상대 경로의 조합을 사용하면 서로 다른 기록으로 관리할 수 있습니다.

</details>

### 문제 3.

전체 파일을 모두 수집한 후 처음 세 개만 화면에 출력하면 최대 수집 파일 수를 3개로 제한한 것과 같은 의미일까요?

<details>
<summary>정답 및 해설</summary>

**정답:** 아닙니다.

**해설:** 화면에 표시할 개수와 탐색 과정에서 수집할 개수는 다릅니다. 수집 상한은 탐색 중에 항목 수를 확인하고 중단하는 방식으로 적용합니다.

</details>

---

<p align="center"><a href="./README.md">Week 10</a> &nbsp;·&nbsp; <a href="./Data_Processing.md">다음 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
