<p align="center"><strong>과제 01</strong></p>
<h1 align="center">반복된 요청만 기록하기</h1>
<p align="center"><a href="../../Resources/01-Request-Report/README.md">학습자료 01</a></p>

---
학교의 공용 출력실에서는 인쇄, 스캔, 복사 등의 요청을 파일에 기록하고 있습니다. 여러 번 접수된 요청을 쉽게 확인하기 위해 두 번 이상 접수된 요청만 별도의 보고서로 작성하려고 합니다.

요청 기록을 불러와 요청별 건수를 집계하고, 반복된 요청만 파일에 저장하는 프로그램을 작성하세요.

<a id="input"></a>

## 입력 파일

학습자료 01에서 사용한 `requests.txt`를 준비하세요. Python 파일과 같은 폴더에 저장합니다. 셋째 줄은 비워 둡니다.

```text
Print
scan

PRINT
copy
print
SCAN
```

요청명 앞뒤의 공백과 대소문자는 구별하지 않으며, 빈 줄은 집계에서 제외합니다.

<p align="center">
  <picture>
    <img src="images/repeat-report-workflow.svg" width="100%" alt="요청 파일의 빈 줄을 제외하고 대소문자를 통일하여 건수를 집계한 뒤 두 번 이상 접수된 요청만 보고서에 기록하는 과정">
  </picture>
</p>

<a id="spec"></a>

## 구현 요구사항

1. 9주차에 작성한 `count_requests()` 함수를 이용하여 요청별 건수를 집계하세요.
2. 두 번 이상 접수된 요청만 처음 등장한 순서대로 `repeat_report.txt`에 기록하세요.
3. 각 요청은 `요청명: 횟수건` 형식으로 한 줄씩 기록하세요.
4. 두 번 이상 접수된 요청이 없다면 ‘반복된 요청이 없습니다.’를 한 줄 기록하세요. 입력 파일의 내용이 비어 있는 경우에도 동일하게 처리합니다.
5. 프로그램을 다시 실행하면 기존 보고서에 내용을 추가하지 않고 새로운 집계 결과로 덮어쓰세요.

<a id="code"></a>
<a id="starter"></a>

## 시작 코드

아래 코드를 작성할 Python 파일에 붙여넣고 `write_repeat_report()` 함수의 TODO를 채우세요. VS Code에서 `requests.txt`가 있는 폴더를 열고 같은 폴더에서 실행합니다.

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


def write_repeat_report(counts):
    output = Path("repeat_report.txt")
    with output.open("w", encoding="utf-8") as report:
        # TODO 1. 두 번 이상 접수된 요청만 한 줄씩 기록하세요.
        # TODO 2. 기록한 요청이 없다면 안내 문구를 작성하세요.
        pass


source = Path("requests.txt")
with source.open(encoding="utf-8-sig") as file:
    counts = count_requests(file)

write_repeat_report(counts)
```

<details>
<summary>[힌트] 안내 문구는 언제 써야 할까요?</summary>

반복문에 들어가기 전에 기록한 항목 수를 0으로 두세요. 보고서에 요청을 쓸 때만 1을 더하면, 반복이 끝난 뒤 안내 문구가 필요한지 판단할 수 있습니다.

</details>

<a id="example"></a>

## 실행 예시

함수 구현을 완료한 뒤 예시마다 `requests.txt`의 내용을 바꾸어 저장하고 프로그램을 실행하세요. 실행 결과는 터미널이 아닌 `repeat_report.txt`에서 확인합니다.

### 예시 1. 반복된 요청이 있는 경우

**입력 파일 · requests.txt**

```text
Print
scan

PRINT
copy
print
SCAN
```

**실행 결과 · repeat_report.txt**

```text
print: 3건
scan: 2건
```

### 예시 2. 반복된 요청이 없는 경우

**입력 파일 · requests.txt**

```text
print
scan
copy
```

**실행 결과 · repeat_report.txt**

```text
반복된 요청이 없습니다.
```

### 예시 3. 입력 파일이 비어 있는 경우

`requests.txt`의 내용을 모두 지우고 저장합니다. 파일 자체는 삭제하지 않습니다.

**실행 결과 · repeat_report.txt**

```text
반복된 요청이 없습니다.
```

<a id="check"></a>

## 실행 점검

실행 결과뿐만 아니라 다음 항목도 확인하세요.

- 요청명 앞뒤의 공백이나 대소문자가 달라도 같은 요청으로 집계되는지
- 빈 줄이 집계에서 제외되는지
- 한 번만 접수된 요청은 보고서에 기록되지 않는지
- 두 번 이상 접수된 요청이 처음 등장한 순서대로 기록되는지
- 반복된 요청이 없다면 안내 문구가 한 줄만 기록되는지
- 다시 실행하면 기존 보고서의 내용이 새로운 결과로 덮어써지는지

<a id="submit"></a>

## 제출 안내

작성한 Python 파일(`.py`)과 실행 예시 1의 결과로 생성된 `repeat_report.txt`를 제출하세요. 실행 점검을 마친 뒤 예시 1의 입력 파일 내용으로 복원하여 다시 실행합니다.

---

<p align="center">
  <a href="../02-Book-Loans/README.md">다음 과제 →</a>
</p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
