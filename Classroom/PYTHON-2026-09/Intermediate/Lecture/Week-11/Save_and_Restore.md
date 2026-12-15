# JSON에 저장하고 다시 불러오기

<p align="center"><a href="./README.md">← Week 11</a> &nbsp;│&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내 →</a></p>

메모와 수동 분류를 `file_metadata.json`에 저장합니다. 같은 폴더를 다시 열면 실제 파일을 탐색한 뒤, 해당 경로의 관리 정보를 불러와 표에 표시합니다. 자동 분류는 현재 메모와 규칙을 이용해 다시 계산합니다.

## 1. JSON 읽기

파일이 없을 때는 처음 실행한 상태로 보고 빈 딕셔너리를 반환합니다. JSON이 손상되거나 예상한 데이터 구조와 다르면, 시작 코드의 `load()`가 오류를 알리고 **JSON 저장** 버튼을 비활성화합니다.

```python
def load_metadata(path):
    try:
        with path.open(encoding="utf-8") as file:
            metadata = json.load(file)
    except FileNotFoundError:
        return {}

    if not isinstance(metadata, dict):
        raise ValueError("파일 경로별 관리 정보가 필요합니다.")

    for key, info in metadata.items():
        if not isinstance(info, dict):
            raise ValueError(f"관리 정보의 형식을 확인하세요: {key}")

        for field in ("memo", "manual_category"):
            if not isinstance(info.get(field, ""), str):
                raise ValueError(f"문자열 값이 필요합니다: {field}")

    return metadata
```

## 2. JSON 쓰기

`ensure_ascii=False`를 지정하면 저장한 파일에서 한글 메모를 그대로 읽을 수 있습니다. 임시 파일에 쓰기가 끝난 뒤 저장 파일과 교체하므로, 쓰는 도중 실패하면 이전 저장 파일을 유지할 수 있습니다.

먼저 `main.py`의 import 부분에 아래 한 줄을 추가하세요.

```python
from tempfile import NamedTemporaryFile
```

```python
def save_metadata(path, metadata):
    temporary_file = NamedTemporaryFile(
        mode="w", encoding="utf-8", dir=path.parent, delete=False
    )
    temporary_path = Path(temporary_file.name)

    try:
        with temporary_file as file:
            json.dump(metadata, file, ensure_ascii=False, indent=2)
        temporary_path.replace(path)
    finally:
        temporary_path.unlink(missing_ok=True)
```

이 실습은 `main.py` 옆에 관리 정보를 둡니다. 샘플 폴더에서 검색을 해도 JSON 파일이 결과에 섞이지 않습니다. 예제는 전체 경로를 키로 사용하므로, 재실행 점검에서는 처음과 같은 위치의 `sample_files`를 여세요.

## LAB 11.3. 재실행해서 복원 확인하기

1. LAB 11.2에서 사용한 파일의 `load_metadata()`와 `save_metadata()`를 교체합니다.
2. 샘플 폴더를 열고 게시본에 ‘배포용 최종본’을 입력해 반영합니다. 게시본을 선택한 상태에서 **보관 지정**을 누릅니다.
3. **JSON 저장**을 누릅니다. `main.py` 옆의 `file_metadata.json`에 게시본의 경로와 관리 정보가 있는지 확인합니다.
4. 앱을 종료하고 다시 실행한 뒤 같은 샘플 폴더를 엽니다. 아래 항목을 차례로 점검합니다.

<table align="center">
  <thead>
    <tr>
      <th align="center">조작</th>
      <th align="center">기대 결과</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">재실행 후 게시본 선택</td>
      <td align="center">‘배포용 최종본’과 ‘보관’ 복원</td>
    </tr>
    <tr>
      <td align="center">재실행 후 원고 선택</td>
      <td align="center">원고 메모는 비어 있고 확장자 규칙으로 ‘문서’ 표시</td>
    </tr>
    <tr>
      <td align="center">게시본의 수동 분류 해제</td>
      <td align="center">메모 규칙을 적용해 ‘배포 자료’ 표시</td>
    </tr>
    <tr>
      <td align="center">샘플 폴더에 새 TXT를 만들고 <strong>새로고침</strong></td>
      <td align="center">새 TXT에는 ‘문서’가 표시되며 기존 파일의 메모는 유지</td>
    </tr>
    <tr>
      <td align="center">앱을 닫고 실습 JSON의 복사본을 만든 뒤, JSON 내용 일부를 깨뜨려 재실행</td>
      <td align="center">오류 안내 표시, <strong>JSON 저장</strong> 비활성화. 점검 뒤 복사본으로 복원</td>
    </tr>
  </tbody>
</table>

## 확인 문제

### 문제 1. 파일이 늘어난 경우

폴더에 새 TXT 파일을 넣고 앱을 다시 실행했습니다. 이전 JSON에 그 파일 경로가 없어도 목록에 보이는 이유는 무엇인가요?

<details>
<summary>정답 및 해설</summary>

**정답** 폴더에서 현재 파일을 새로 탐색해 목록을 만들기 때문입니다.

**해설** JSON은 파일에 연결할 메모와 수동 분류를 제공합니다. 새 파일도 탐색 결과에 포함되며, 메모와 수동 분류가 비어 있더라도 확장자 규칙은 적용됩니다.

</details>

---

<p align="center"><a href="./Category_Integration.md">← 이전</a> &nbsp;·&nbsp; <a href="./README.md">Week 11</a> &nbsp;·&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
