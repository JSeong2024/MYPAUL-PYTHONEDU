<p align="center"><strong>과제 02</strong></p>
<h1 align="center">같은 제목의 책 대여하기</h1>
<p align="center"><a href="../../Resources/02-Participant-Records/README.md">학습자료 02</a></p>

---

도서관에는 『파이썬 따라하기』 두 권과 『바다의 지도』 한 권이 있습니다. 같은 제목의 책이라도 한 권을 대여했을 때 다른 한 권의 대여 상태는 변경되지 않아야 합니다.

각 책을 구별하여 대여 및 반납 상태를 개별적으로 관리하는 프로그램을 작성하세요.

## 보유 도서

<table align="center">
  <thead><tr><th align="center">도서명</th><th align="center">보유 수량</th><th align="center">초기 상태</th></tr></thead>
  <tbody>
    <tr><td align="center">파이썬 따라하기</td><td align="center">2권</td><td align="center">모두 대여 가능</td></tr>
    <tr><td align="center">바다의 지도</td><td align="center">1권</td><td align="center">대여 가능</td></tr>
  </tbody>
</table>

<p align="center">
  <picture>
    <img src="images/book-loan-status.svg" width="100%" alt="같은 제목의 두 책과 다른 제목의 책을 구별하여 대여 및 반납할 때 각 책의 상태가 어떻게 바뀌는지 비교">
  </picture>
</p>

## 구현 요구사항

1. 세 권의 책을 개별적으로 구별하고, 대여하거나 반납할 책을 선택할 수 있도록 하세요.
2. 선택한 책을 대여하면 ‘대여 중’으로, 반납하면 ‘대여 가능’으로 상태를 변경하세요.
3. 이미 대여 중인 책을 다시 대여하거나 대여 가능한 책을 반납하려는 경우에는 안내 문구를 표시하고 기존 상태를 유지하세요.
4. 대여하거나 반납한 뒤에는 세 권의 대여 상태를 각각 확인할 수 있도록 하세요.
5. 프로그램을 종료하지 않고 대여와 반납을 연속으로 진행할 수 있도록 하세요.

같은 제목의 책을 구별하는 방법과 메뉴 구성, 출력 형식은 자유롭게 설계해도 됩니다.

## 실행 예시

아래는 도서 번호를 이용하여 책을 구별한 경우의 예시입니다. 도서 번호와 메뉴 구성, 출력 형식은 예시와 동일할 필요가 없습니다.

```text
===== 도서 관리 =====
101 | 파이썬 따라하기 | 대여 가능
102 | 파이썬 따라하기 | 대여 가능
103 | 바다의 지도     | 대여 가능

1. 대여
2. 반납
3. 목록 조회
0. 종료

메뉴 선택: 1
대여할 도서 번호: 102

[대여 결과]
101 | 파이썬 따라하기 | 대여 가능
102 | 파이썬 따라하기 | 대여 중
103 | 바다의 지도     | 대여 가능
```

<a id="check"></a>

## 실행 점검

모든 책이 대여 가능한 초기 상태에서 아래 순서대로 실행 결과를 확인하세요. 표에서 ‘첫 번째 책’과 ‘두 번째 책’은 『파이썬 따라하기』 두 권을 가리킵니다.

<table align="center">
  <thead><tr><th align="center">순서</th><th>상태 및 조작</th><th align="center">첫 번째 책</th><th align="center">두 번째 책</th><th align="center">바다의 지도</th></tr></thead>
  <tbody>
    <tr><td align="center">1</td><td>초기 상태</td><td align="center">대여 가능</td><td align="center">대여 가능</td><td align="center">대여 가능</td></tr>
    <tr><td align="center">2</td><td>두 번째 책 대여</td><td align="center">대여 가능</td><td align="center"><strong>대여 중</strong></td><td align="center">대여 가능</td></tr>
    <tr><td align="center">3</td><td>첫 번째 책 대여</td><td align="center"><strong>대여 중</strong></td><td align="center">대여 중</td><td align="center">대여 가능</td></tr>
    <tr><td align="center">4</td><td>두 번째 책 반납</td><td align="center">대여 중</td><td align="center"><strong>대여 가능</strong></td><td align="center">대여 가능</td></tr>
    <tr><td align="center">5</td><td>첫 번째 책 재대여 시도</td><td align="center">대여 중</td><td align="center">대여 가능</td><td align="center">대여 가능</td></tr>
    <tr><td align="center">6</td><td>두 번째 책 재반납 시도</td><td align="center">대여 중</td><td align="center">대여 가능</td><td align="center">대여 가능</td></tr>
    <tr><td align="center">7</td><td>『바다의 지도』 대여</td><td align="center">대여 중</td><td align="center">대여 가능</td><td align="center"><strong>대여 중</strong></td></tr>
    <tr><td align="center">8</td><td>첫 번째 책 반납</td><td align="center"><strong>대여 가능</strong></td><td align="center">대여 가능</td><td align="center">대여 중</td></tr>
  </tbody>
</table>

5번과 6번에서는 안내 문구가 표시되고 세 권의 대여 상태가 모두 그대로 유지되는지 확인하세요.

<a id="submit"></a>

## 제출 안내

작성한 Python 파일(`.py`)을 제출하세요. 코드 상단에 같은 제목의 책 두 권을 구별하기 위해 사용한 방법을 주석으로 간단히 설명해 주세요.


---

<p align="center">
  <a href="../01-Repeat-Report/README.md">← 이전 과제</a>
  &nbsp;&nbsp;│&nbsp;&nbsp;
  <a href="../03-Lost-and-Found/README.md">다음 과제 →</a>
</p>

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
