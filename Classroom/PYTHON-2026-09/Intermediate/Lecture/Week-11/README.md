# Week 11 — File Manager Integration

<p align="center"><a href="../Week-10/">← Week 10</a> &nbsp;│&nbsp; <a href="../../Project/File-Manager/">프로젝트 안내</a> &nbsp;│&nbsp; <a href="https://jseong2024.github.io/MYPAUL-PYTHONEDU/docs/2026-09/intermediate/file-manager/">프로젝트 페이지</a></p>

**수업일**: 2027.01.09. (토) 10:40 ~ 12:00  
**프로젝트 제출 마감일**: 2027.01.03. (일)

Week 10에 만든 파일 조회 화면에 메모, 분류, JSON 저장을 연결합니다. 수업일보다 프로젝트 마감이 앞서므로, 제출 전에 이 자료의 실습과 실행 점검을 먼저 진행하세요. 실제 수업에서는 같은 샘플을 사용해 기능 연결과 오류를 점검합니다.

## Lecture Materials

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="center">수업자료</th><th align="center">주요 내용</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">01</td><td align="center"><a href="./File_Selection_and_Memo.md"><strong>File Selection &amp; Memo</strong></a></td><td align="center">선택 행의 경로, 메모 수정 및 검색 갱신</td></tr>
    <tr><td align="center">02</td><td align="center"><a href="./Category_Integration.md"><strong>Category Integration</strong></a></td><td align="center">수동 분류, 자동 분류 규칙 및 처리 순서</td></tr>
    <tr><td align="center">03</td><td align="center"><a href="./Save_and_Restore.md"><strong>Save &amp; Restore</strong></a></td><td align="center">JSON 저장, 재실행 후 복원 및 오류 처리</td></tr>
  </tbody>
</table>

## 실습 준비

1. [시작 코드](./practice/main.py)와 [샘플 파일 ZIP](./practice/sample_files.zip)을 내려받으세요. ZIP을 풀어 `main.py`와 `sample_files`가 같은 위치에 있도록 정리합니다.
2. PySide6가 설치된 Python 환경을 VS Code에서 선택하세요. 설치가 필요한 경우 [Week 10 실습 준비](../Week-10/README.md#실습-준비)를 참고하세요.
3. `main.py`를 열고 `Ctrl + F5`로 실행하세요. **폴더 선택**에서 `sample_files`를 열고 이름이 같은 안내문 두 개와 포스터 한 개가 표시되는지 확인합니다.

```text
practice/
├── main.py
└── sample_files/
    ├── 원고/안내문.txt
    ├── 게시/안내문.txt
    └── 이미지/포스터.jpg
```

샘플은 도서부의 겨울 책 교환 행사 자료입니다. 원고와 게시본은 내용이 다르며, 포스터는 JPEG 파일입니다. 세 실습은 같은 `main.py`에 순서대로 적용합니다. Week 10에 작성한 프로그램을 사용하는 경우에는 예제의 경로 식별, 메모 반영, 분류, 저장 함수를 해당 화면에 연결하세요.

## Mini Project — File Manager

<table align="center">
  <thead>
    <tr>
      <th align="center">순서</th>
      <th align="center">진행 점검</th>
      <th align="center">확인할 결과</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center">LAB 11.1</td>
      <td align="center"><code>게시/안내문.txt</code>에 ‘배포용 최종본’을 반영한 뒤 ‘배포’ 검색</td>
      <td align="center">게시본 한 건만 조회됩니다. 검색을 해제해도 원고의 메모는 비어 있습니다.</td>
    </tr>
    <tr>
      <td align="center">LAB 11.2</td>
      <td align="center">게시본을 ‘보관’으로 지정한 후 해제</td>
      <td align="center">‘배포 자료’ → ‘보관’ → ‘배포 자료’ 순으로 표시됩니다.</td>
    </tr>
    <tr>
      <td align="center">LAB 11.3</td>
      <td align="center">게시본을 다시 ‘보관’으로 지정하고 저장한 뒤 재실행</td>
      <td align="center">같은 폴더를 열면 게시본의 메모와 ‘보관’ 분류가 복원됩니다.</td>
    </tr>
    <tr>
      <td align="center">최종 확인</td>
      <td align="center">샘플 폴더에 새 TXT를 추가하고 새로고침</td>
      <td align="center">새 파일에는 ‘문서’가 표시되며 기존 메모와 원본 파일은 그대로 유지됩니다.</td>
    </tr>
  </tbody>
</table>

프로젝트 전체 요구사항과 제출 안내는 [Project Guide](../Week-09/Project_Guide.md)를 확인하세요. [학습자료 04](../../Project/File-Manager/Resources/04-File-Metadata/)와 [과제 04](../../Project/File-Manager/Assignments/04-File-Manager-Metadata/)는 프로젝트의 별도 복습 자료와 과제입니다.

---

<p align="center"><a href="../">← Lecture 목록</a> &nbsp;·&nbsp; <a href="./File_Selection_and_Memo.md">File Selection &amp; Memo →</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
