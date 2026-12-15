# 선택한 파일과 메모 연결하기

<p align="center"><a href="./README.md">← Week 11</a> &nbsp;│&nbsp; <a href="./Category_Integration.md">Category Integration →</a></p>

도서부의 원고 폴더와 게시 폴더에는 각각 `안내문.txt`가 있습니다. 게시본에만 ‘배포용 최종본’이라는 메모를 남기고, 그 메모로 다시 검색해 봅니다.

## 1. 표의 행에서 파일 경로 가져오기

파일명 열에는 이름을 표시하고, 같은 항목의 `UserRole`에 전체 경로를 넣습니다. 아래 코드는 시작 코드의 `refresh_table()`에 포함되어 있습니다.

```python
file_item = QTableWidgetItem(path.name)
file_item.setData(Qt.ItemDataRole.UserRole, str(path))
self.table.setItem(row, 0, file_item)
```

검색으로 목록이 줄어들면 게시본과 원고의 행 번호가 달라질 수 있습니다. `selected_path()`는 현재 선택된 행의 첫 번째 열에서 경로를 꺼냅니다.

```python
def selected_path(self):
    rows = self.table.selectionModel().selectedRows(0)
    if not rows:
        return None

    item = self.table.item(rows[0].row(), 0)
    return item.data(Qt.ItemDataRole.UserRole)
```

## 2. 입력값을 파일별 관리 정보에 반영하기

`self.metadata`는 전체 경로를 키로 쓰는 딕셔너리입니다. `setdefault()`로 선택한 파일의 관리 정보를 가져오고, 해당 파일에 기록이 없으면 빈 딕셔너리를 만듭니다.

```python
def apply_memo(self):
    key = self.selected_path()
    if key is None:
        return

    info = self.metadata.setdefault(key, {})
    info["memo"] = self.memo_input.text().strip()
    self.refresh_table()
```

`refresh_table()`은 현재 검색어로 파일명과 메모를 다시 확인합니다. 같은 경로가 조회 결과에 남아 있으면 선택을 복원하고, 결과에서 빠졌으면 선택을 해제합니다. ‘메모 반영’으로 바꾼 값은 우선 실행 중인 딕셔너리에 들어가며, 파일 저장은 LAB 11.3에서 연결합니다.

## LAB 11.1. 게시본에만 메모 남기기

1. 시작 코드의 `FileManager` 클래스 안에서 `selected_path()`와 `apply_memo()`를 위 코드로 교체합니다. 메서드 들여쓰기를 클래스 안으로 맞춥니다.
2. `sample_files` 폴더를 열고 `게시/안내문.txt`를 선택합니다.
3. ‘배포용 최종본’을 입력하고 **메모 반영**을 누릅니다.
4. 검색란에 ‘배포’를 입력한 뒤, 검색어를 지워 두 안내문의 메모를 비교합니다.

<table align="center">
  <thead>
    <tr>
      <th align="center">조작</th>
      <th align="center">기대 결과</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">‘배포’ 검색</td>
      <td align="center">게시 폴더의 안내문 한 건 표시</td>
    </tr>
    <tr>
      <td align="center">검색어 삭제</td>
      <td align="center">전체 세 건 표시, 원고의 메모는 빈 칸</td>
    </tr>
    <tr>
      <td align="center">게시본을 선택한 뒤 검색어 ‘배포’ 입력</td>
      <td align="center">게시본이 조회 결과에 남아 선택 유지</td>
    </tr>
    <tr>
      <td align="center">메모를 비운 상태에서 <strong>메모 반영</strong></td>
      <td align="center">검색 조건을 만족하는 파일이 없어 0건 표시</td>
    </tr>
  </tbody>
</table>

마지막 점검에서 메모를 지웠다면 검색을 해제한 뒤 ‘배포용 최종본’을 다시 입력하세요. 다음 실습에서 이 메모로 자동 분류를 확인합니다.

## 확인 문제

### 문제 1. 검색 결과의 첫 행

필터를 적용하니 게시본이 표의 첫 행에 표시됩니다. 메모 딕셔너리의 키로 `0`을 사용하면 어떤 문제가 생길까요?

<details>
<summary>정답 및 해설</summary>

**정답** 검색 조건에 따라 다른 파일에도 같은 키가 사용될 수 있습니다.

**해설** 행 번호는 현재 표의 위치입니다. 파일별 메모를 선택한 경로에 연결하면 표를 다시 그려도 원고와 게시본을 각각 찾을 수 있습니다.

</details>

---

<p align="center"><a href="./README.md">Week 11</a> &nbsp;·&nbsp; <a href="./Category_Integration.md">다음 →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
