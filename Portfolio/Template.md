# 포트폴리오 등록 양식

<p align="center"><a href="./README.md">← 포트폴리오 목록</a></p>

공개에 동의한 수강생의 결과물을 학생별 폴더로 관리합니다. 공개용 이름과 자체 부여한 학생 번호를 사용하며, 실제 제출된 파일만 등록합니다.

## 학생 번호 및 폴더명

학생 번호(Student ID)는 `YYNNNN` 형식으로 부여합니다. `YY`는 최초 등록 연도의 끝 두 자리이며, `NNNN`은 해당 연도의 일련번호(0001~9999)입니다. 실제 학교 학번과는 별도로 관리합니다.

- 폴더명: `공개용 이름-학생 번호` (예: `학생이름-260001`)
- 매년 `0001`부터 순차적으로 부여하며, 동명이인에게도 서로 다른 번호를 부여합니다.
- 다른 교육과정에 참여하더라도 기존 학생 번호와 폴더명을 유지합니다.
- 한 번 부여한 학생 번호는 변경하거나 재사용하지 않습니다.

## 폴더 구성

```text
Portfolio/
└── 학생이름-260001/
    ├── README.md
    ├── assets/
    │   └── student-portfolio-card.webp
    └── PYTHON-2026-09/
        ├── README.md
        ├── Assignments/
        │   └── assignment_01.py
        ├── Labs/
        │   └── lab_10_1.py
        └── Project/
            ├── README.md
            ├── main.py
            └── screenshots/
```

위 구조는 예시입니다. 보고서나 추가 자료가 필요한 과제는 과제별 하위 폴더로 관리할 수 있습니다.

## 학생별 README

- 상단: 공개용 이름 또는 학생증 이미지 (`<picture>` 사용)
- 수강 이력: 교육과정별 README 링크
- 하단: 전체 포트폴리오 목록 및 작성자의 이용 조건

## 교육과정별 README

- 상단: 과정명, 학생 포트폴리오 및 교육과정 안내 링크
- 과제: 과제명과 제출된 보고서 및 소스 코드 링크
- 실습: LAB 번호 및 제목과 제출 코드 링크
- 프로젝트: 소개, 구현 기능, 실행 방법, 실행 화면 및 제출 파일 링크
- 하단: 학생 포트폴리오로 돌아가는 링크와 작성자의 이용 조건

[포트폴리오 목록](./README.md)과 [웹페이지 등록 목록](../docs/2026-09/intermediate/file-manager/portfolios.js)에 공개용 이름, 학생 번호가 포함된 폴더명 및 교육과정 식별자가 추가됩니다. 학생증 QR 코드는 학생별 최상위 포트폴리오 주소로 연결합니다.

---

<p align="center"><sub>© 2026 Choi Jae-Seong · ONEUL</sub><br><sub>Educational Content · <a href="https://github.com/JSeong2024/MYPAUL-PYTHONEDU/blob/main/LICENSE-CONTENT.md">CC BY-NC 4.0</a></sub></p>
