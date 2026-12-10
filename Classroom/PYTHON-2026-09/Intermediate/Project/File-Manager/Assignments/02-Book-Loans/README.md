<p align="center"><strong>과제 02</strong></p>
<h1 align="center">같은 제목의 책 대여하기</h1>
<p align="center"><a href="../../Resources/02-Participant-Records/README.md">학습자료 02</a></p>

---

도서관에 『파이썬 따라하기』가 두 권 있습니다. 한 권을 빌려 가도 다른 한 권은 빌릴 수 있어야 합니다. 같은 제목의 두 책을 각각 대여하고 반납할 수 있도록 프로그램을 작성하세요.

## 보유 도서

<table align="center">
  <thead><tr><th align="center">책 제목</th><th align="center">보유 수량</th><th align="center">처음 상태</th></tr></thead>
  <tbody>
    <tr><td align="center">파이썬 따라하기</td><td align="center">2권</td><td align="center">모두 대여 가능</td></tr>
    <tr><td align="center">바다의 지도</td><td align="center">1권</td><td align="center">대여 가능</td></tr>
  </tbody>
</table>

## 요구사항

1. 세 권 중 빌리거나 반납할 책 한 권을 선택할 수 있게 하세요. 제목이 같은 두 권을 어떻게 구별할지는 직접 정하세요.
2. 선택한 책을 대여하면 그 책의 상태를 ‘대여 중’으로, 반납하면 ‘대여 가능’으로 바꾸세요.
3. 대여하거나 반납한 뒤에는 세 권의 대여 상태를 각각 확인할 수 있게 하세요. 화면에 표시하는 형식은 자유입니다.


<a id="check"></a>

## 실행 점검

프로그램을 한 번 실행한 뒤, 아래 순서대로 대여와 반납을 진행하세요. 각 단계에서 세 권의 상태를 표와 비교하세요. 표에서 ‘첫째 권’과 ‘둘째 권’은 『파이썬 따라하기』 두 권을 가리킵니다.

<table align="center">
  <thead><tr><th align="center">순서</th><th align="center">첫째 권</th><th align="center">둘째 권</th><th align="center">바다의 지도</th></tr></thead>
  <tbody>
    <tr><td align="center">처음 실행</td><td align="center">대여 가능</td><td align="center">대여 가능</td><td align="center">대여 가능</td></tr>
    <tr><td align="center">둘째 권 대여</td><td align="center">대여 가능</td><td align="center"><strong>대여 중</strong></td><td align="center">대여 가능</td></tr>
    <tr><td align="center">첫째 권 대여</td><td align="center"><strong>대여 중</strong></td><td align="center">대여 중</td><td align="center">대여 가능</td></tr>
    <tr><td align="center">둘째 권 반납</td><td align="center">대여 중</td><td align="center"><strong>대여 가능</strong></td><td align="center">대여 가능</td></tr>
  </tbody>
</table>

<a id="submit"></a>

## 제출

작성한 파이썬 파일(`.py`)을 제출하세요. 코드 첫 줄에 같은 제목의 책 두 권을 어떻게 구별했는지 주석으로 적어 주세요.

---

<p align="center">
  <a href="../01-Repeat-Report/README.md">← 이전 과제</a>
  &nbsp;&nbsp;│&nbsp;&nbsp;
  <a href="../03-Lost-and-Found/README.md">다음 과제 →</a>
</p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
