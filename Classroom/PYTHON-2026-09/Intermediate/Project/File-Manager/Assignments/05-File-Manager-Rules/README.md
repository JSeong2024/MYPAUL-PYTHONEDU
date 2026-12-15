<p align="center"><strong>과제 05</strong></p>
<h1 align="center">내 파일 매니저에서 자동 분류 규칙 관리하기</h1>
<p align="center"><a href="../README.md">과제 목록</a> &nbsp;·&nbsp; <a href="../../Resources/05-Automatic-Classification-Rules/README.md">학습자료 05</a></p>

---

<p>Week 10 실습에서 만든 PySide6 파일 매니저를 바탕으로 자동 분류 규칙을 화면에서 관리할 수 있게 하세요. 규칙을 추가·수정·삭제하고, 현재 파일 목록에 변경 결과가 반영되는지 확인합니다.</p>

<h2 id="prepare">준비</h2>

<p><a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/raw/refs/heads/main/Classroom/PYTHON-2026-09/Intermediate/Lecture/Week-11/practice/sample_files.zip">Week 11 샘플 파일 ZIP</a>을 풀고 파일 매니저에서 <code>sample_files</code> 폴더를 여세요. 실습 파일은 <code>원고/안내문.txt</code>, <code>게시/안내문.txt</code>, <code>이미지/포스터.jpg</code>입니다. 기존에 저장한 메모나 규칙이 결과에 섞이지 않도록 연습용 설정에서 진행하세요.</p>

<p>‘배포 자료’, ‘문서’, ‘홍보 자료’, ‘행사 자료’, ‘보관’ 카테고리를 준비하세요. 프로그램에 고정 카테고리 목록을 두어도 됩니다.</p>

<h2 id="spec">요구사항</h2>

<table align="center">
  <thead>
    <tr><th align="center">기능</th><th align="center">구현 내용</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">규칙 추가</td><td align="center">화면에서 파일명·확장자·메모 중 검사할 항목과 비교할 값, 카테고리를 지정할 수 있습니다.</td></tr>
    <tr><td align="center">규칙 수정·삭제</td><td align="center">등록된 규칙을 화면에서 변경하거나 지울 수 있습니다. 변경 즉시 갱신하거나 자동 분류 버튼을 눌러 반영할 수 있습니다.</td></tr>
    <tr><td align="center">입력 확인</td><td align="center">비교할 값이 비어 있거나 공백뿐인 경우, 또는 유효한 카테고리를 선택하지 않은 경우에는 안내를 표시하고 기존 목록을 유지합니다.</td></tr>
    <tr><td align="center">자동 분류</td><td align="center">여러 규칙이 맞을 때 적용 기준을 정합니다. 수동 분류를 우선하며, 해당하는 규칙이 없으면 ‘미분류’를 표시합니다.</td></tr>
    <tr><td align="center">저장과 복원</td><td align="center">프로그램을 다시 실행해도 이번에 편집한 규칙과 적용 순서가 유지됩니다.</td></tr>
  </tbody>
</table>

<p>원본 파일의 이름, 위치, 내용은 그대로 유지하세요. 규칙 관리 화면은 기존 창에 넣거나 별도 대화상자로 만들 수 있습니다.</p>

<h2 id="rules">실습용 규칙</h2>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="center">검사할 항목</th><th align="center">비교할 값</th><th align="center">카테고리</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="center">메모에 포함</td><td align="center"><code>배포</code></td><td align="center">배포 자료</td></tr>
    <tr><td align="center">2</td><td align="center">확장자 일치</td><td align="center"><code>txt</code></td><td align="center">문서</td></tr>
    <tr><td align="center">3</td><td align="center">파일명에 포함</td><td align="center"><code>포스터</code></td><td align="center">홍보 자료</td></tr>
  </tbody>
</table>

<h2 id="check">실행 점검</h2>

<p>아래 기대 결과는 위에서부터 처음 일치한 규칙을 쓰는 예시입니다. 다른 우선순위를 선택했다면 자신의 기준에 따라 기대 결과를 적으세요.</p>

<table align="center">
  <thead>
    <tr><th align="center">순서</th><th align="center">조작</th><th align="center">기대 결과</th></tr>
  </thead>
  <tbody>
    <tr><td align="center">1</td><td align="center">예시 규칙 세 개를 화면에서 등록하고 게시본에만 ‘배포용 최종본’ 입력</td><td align="center">원고는 ‘문서’, 게시본은 ‘배포 자료’, 포스터는 ‘홍보 자료’</td></tr>
    <tr><td align="center">2</td><td align="center">포스터 규칙의 카테고리를 ‘행사 자료’로 변경</td><td align="center">포스터만 ‘행사 자료’로 변경</td></tr>
    <tr><td align="center">3</td><td align="center">포스터를 ‘보관’으로 직접 지정하고 포스터 규칙 삭제. 이어서 수동 분류 해제</td><td align="center">규칙 삭제 직후 ‘보관’ 유지, 수동 분류 해제 후 ‘미분류’</td></tr>
    <tr><td align="center">4</td><td align="center">비교할 값에 공백만 입력해 규칙 추가 시도</td><td align="center">안내가 표시되고 기존 규칙 목록 유지</td></tr>
    <tr><td align="center">5</td><td align="center">포스터 규칙을 ‘행사 자료’로 다시 등록하고 저장한 뒤, 다시 실행해 같은 폴더 열기</td><td align="center">저장한 규칙과 순서가 복원되고 포스터는 ‘행사 자료’로 표시</td></tr>
  </tbody>
</table>

<h2 id="submit">제출</h2>

<p>실행에 필요한 Python 소스와 점검표를 제출하세요. 점검표에는 <strong>조작, 기대 결과, 실제 결과</strong>를 기록하고, 여러 규칙이 맞을 때 어떤 기준으로 하나를 선택했는지 한 줄로 적으세요.</p>

---

<p align="center"><a href="../04-File-Manager-Metadata/README.md">← 이전 과제</a></p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
