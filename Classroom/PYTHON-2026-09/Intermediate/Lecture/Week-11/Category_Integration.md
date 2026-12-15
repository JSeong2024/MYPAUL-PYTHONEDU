# 수동 분류와 자동 분류 연결하기

<p align="center"><a href="./README.md">← Week 11</a> &nbsp;│&nbsp; <a href="./Save_and_Restore.md">Save &amp; Restore →</a></p>

목록을 갱신할 때 파일마다 표시할 카테고리를 계산합니다. 직접 지정한 카테고리가 있으면 우선 적용하고, 해당 값이 비어 있으면 자동 분류 규칙을 순서대로 확인합니다.

## 1. 적용할 규칙 확인하기

<table align="center">
  <thead>
    <tr>
      <th align="center">확인 순서</th>
      <th align="center">기준</th>
      <th align="center">값</th>
      <th align="center">표시할 카테고리</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">1</td>
      <td align="center">메모에 포함</td>
      <td align="center">배포</td>
      <td align="center">배포 자료</td>
    </tr>
    <tr>
      <td align="center">2</td>
      <td align="center">확장자가 일치</td>
      <td align="center">txt</td>
      <td align="center">문서</td>
    </tr>
  </tbody>
</table>

`게시/안내문.txt`에 ‘배포용 최종본’이라는 메모가 있으면 두 규칙이 모두 맞습니다. 이 실습에서는 먼저 일치한 1번 규칙을 적용합니다. 확장자는 앞의 마침표를 제거하고 영문 대소문자를 구분하지 않습니다.

## 2. 표시할 카테고리 계산하기

시작 코드의 함수 `category_for()`를 교체합니다. `return`으로 결과를 돌려주면 이후의 규칙 검사는 끝납니다.

```python
def category_for(path, info):
    manual = info.get("manual_category", "")
    if manual:
        return manual

    memo = info.get("memo", "").casefold()
    extension = path.suffix.lstrip(".").casefold()

    for field, value, category in RULES:
        if field == "memo" and value.casefold() in memo:
            return category
        if field == "extension" and value.lstrip(".").casefold() == extension:
            return category

    return "미분류"
```

## 3. 수동 분류 지정과 해제 연결하기

`FileManager` 클래스의 `set_manual_category()`를 교체합니다. **보관 지정**은 `"보관"`을, **수동 분류 해제**는 빈 문자열을 전달합니다.

```python
def set_manual_category(self, category):
    key = self.selected_path()
    if key is None:
        return

    info = self.metadata.setdefault(key, {})
    info["manual_category"] = category
    self.refresh_table()
```

수동 분류를 해제한 파일은 다음 화면 갱신에서 현재 규칙으로 다시 계산됩니다. 폴더 속 파일은 그대로 두고, 관리 정보와 표의 표시값을 갱신합니다.

## LAB 11.2. 분류 결과 바꿔 보기

LAB 11.1에서 수정한 `main.py`에 위 코드를 적용하세요. 프로그램을 다시 실행했다면, 게시본의 메모에 ‘배포용 최종본’을 다시 입력하고 **메모 반영**을 누릅니다.

<table align="center">
  <thead>
    <tr>
      <th align="center">조작</th>
      <th align="center">기대 결과</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">게시본에 ‘배포용 최종본’ 메모 반영</td>
      <td align="center">게시본은 ‘배포 자료’, 원고는 ‘문서’, 포스터는 ‘미분류’</td>
    </tr>
    <tr>
      <td align="center">게시본에 <strong>보관 지정</strong></td>
      <td align="center">게시본의 카테고리는 ‘보관’</td>
    </tr>
    <tr>
      <td align="center">게시본에 <strong>수동 분류 해제</strong></td>
      <td align="center">게시본이 다시 ‘배포 자료’로 표시</td>
    </tr>
    <tr>
      <td align="center">게시본의 메모를 ‘최종본’으로 바꾸고 반영</td>
      <td align="center">확장자 규칙에 따라 게시본이 ‘문서’로 표시</td>
    </tr>
  </tbody>
</table>

실습에서는 두 규칙이 코드에 준비되어 있습니다. 사용자 규칙 등록·변경 기능은 [Project Guide](../Week-09/Project_Guide.md)의 요구사항을 적용하세요.

## 확인 문제

### 문제 1. 규칙 순서 바꾸기

수동 분류를 해제한 상태에서 ‘배포용 최종본’ 메모가 있는 TXT 파일을 분류합니다. 확장자 규칙을 메모 규칙보다 앞에 두면 어떻게 될까요?

<details>
<summary>정답 및 해설</summary>

**정답** ‘문서’로 표시됩니다.

**해설** 두 규칙에 모두 해당합니다. 규칙을 위에서부터 확인하므로 확장자 규칙에서 ‘문서’를 반환하고 검사를 마칩니다.

</details>

---

<p align="center"><a href="./File_Selection_and_Memo.md">← 이전</a> &nbsp;·&nbsp; <a href="./README.md">Week 11</a> &nbsp;·&nbsp; <a href="./Save_and_Restore.md">다음 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
