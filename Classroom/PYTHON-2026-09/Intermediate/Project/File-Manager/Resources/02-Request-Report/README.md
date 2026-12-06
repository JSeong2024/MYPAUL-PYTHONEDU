<p align="center"><strong>PYTHON INTERMEDIATE &nbsp;·&nbsp; 보충 학습자료 02</strong></p>
<h1 align="center">요청 집계 보고서 만들기</h1>
<p align="center"><a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager">프로젝트 안내</a> &nbsp;·&nbsp; <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/tree/main/Classroom/PYTHON-2026-09/Intermediate/Project/File-Manager/Resources">학습자료 목록</a> &nbsp;·&nbsp; <a href="../../Assignments/01-Repeat-Report/README.md">과제 01 →</a></p>

---

[입력 준비](#input)　·　[보고서 작성](#write)　·　[인코딩](#encoding)

9주차에는 요청 이름과 건수를 딕셔너리에 모았습니다. 이번에는 마지막 줄의 `print(counts)` 자리에 파일 쓰기 코드를 넣어, 프로그램을 종료한 뒤에도 다시 열어 볼 수 있는 보고서를 만듭니다.

<a id="input"></a>

## 입력 준비

실습 폴더에 `requests.txt`를 만들고 아래 내용을 입력하세요. 셋째 줄은 비워 둡니다. VS Code에서 이 폴더를 열고 같은 폴더에서 Python 코드를 실행하세요.

```text
Print
scan

PRINT
copy
print
SCAN
```

<a id="write"></a>

## 보고서 작성

```python
from pathlib import Path


def count_requests(lines):
    counts = {}

    for line in lines:
        item = line.strip().lower()
        if not item:
            continue
        counts[item] = counts.get(item, 0) + 1

    return counts


source = Path("requests.txt")
with source.open(encoding="utf-8-sig") as file:
    counts = count_requests(file)

output = Path("report.txt")
with output.open("w", encoding="utf-8") as report:
    for item in counts:
        report.write(f"{item}: {counts[item]}건\n")
```

`for item in counts`는 요청 이름을 처음 등장한 순서로 꺼냅니다. `counts[item]`은 해당 요청의 건수입니다. `write()`에 넘길 문자열 끝에 `\n`을 넣으면 다음 요청이 새 줄에 기록됩니다.

<details>
<summary>실행 결과와 비교하기 · report.txt</summary>

```text
print: 3건
scan: 2건
copy: 1건
```

</details>

**한 번 더 실행해 보세요.** 입력 파일 끝에 `COPY`를 한 줄 추가하세요. `"w"`는 파일을 새로 쓰므로, 다시 실행하면 보고서의 마지막 줄이 `copy: 2건`으로 바뀝니다.

<a id="encoding"></a>

## 인코딩

**읽을 때도 `utf-8`을 써도 될까요?** 네. BOM은 UTF-8 파일의 맨 앞에 붙을 수 있는 서명입니다. BOM이 없는 파일은 `utf-8`과 `utf-8-sig` 중 어느 쪽으로 읽어도 같은 문자열을 얻습니다. 첫 줄에 `Print`가 적힌 파일을 비교해 보세요.

<table align="center">
  <thead>
    <tr><th align="center">입력 파일</th><th align="center"><code>utf-8</code>로 읽기</th><th align="center"><code>utf-8-sig</code>로 읽기</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">BOM 없음</td><td align="center"><code>Print</code></td><td align="center"><code>Print</code></td></tr>
    <tr><td align="center">BOM 있음</td><td align="center"><code>Print</code> 앞에 보이지 않는 문자 하나가 남음</td><td align="center"><code>Print</code></td></tr>
  </tbody>
</table>

**이번 실습에서는 `requests.txt`를 `utf-8-sig`로 읽습니다.** BOM을 일반 `utf-8`로 읽으면 첫 줄 앞에 문자 하나(`\ufeff`)가 남습니다. 수업에서 사용한 `strip().lower()`도 이 문자를 지우지 않으므로, 첫 줄의 `Print`와 뒤의 `PRINT`가 서로 다른 키로 집계될 수 있습니다. `utf-8-sig`로 읽으면 두 요청 모두 `print`로 집계됩니다.

**새 보고서는 `utf-8`로 씁니다.** 이렇게 만든 `report.txt`에는 BOM이 없으므로 나중에 두 방식 중 어느 쪽으로 읽어도 결과가 같습니다. 쓰기에 `utf-8-sig`를 지정하면 새 파일 앞에 BOM이 붙습니다.

---

<p align="center"><a href="../../Assignments/01-Repeat-Report/README.md">다음 실습 · 반복된 요청만 기록하기 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
