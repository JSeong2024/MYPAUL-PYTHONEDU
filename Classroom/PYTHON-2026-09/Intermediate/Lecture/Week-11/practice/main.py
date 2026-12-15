import json
from functools import partial
from pathlib import Path

from PySide6.QtCore import Qt
from PySide6.QtWidgets import (
    QAbstractItemView,
    QApplication,
    QFileDialog,
    QHBoxLayout,
    QLabel,
    QLineEdit,
    QMessageBox,
    QPushButton,
    QTableWidget,
    QTableWidgetItem,
    QVBoxLayout,
    QWidget,
)


SAMPLE_DIR = Path(__file__).resolve().parent / "sample_files"
DATA_FILE = SAMPLE_DIR.parent / "file_metadata.json"
RULES = [
    ("memo", "배포", "배포 자료"),
    ("extension", "txt", "문서"),
]


def category_for(path, info):
    # LAB 11.2
    return "미분류"


def load_metadata(path):
    # LAB 11.3
    return {}


def save_metadata(path, metadata):
    # LAB 11.3
    raise NotImplementedError("LAB 11.3에서 JSON 저장을 연결합니다.")


class FileManager(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("File Manager — Week 11")
        self.resize(850, 420)
        self.root = None
        self.files = []
        self.metadata = {}
        self.can_save = True

        self.folder_label = QLabel("샘플 폴더를 선택하세요.")
        self.status = QLabel("")
        self.search = QLineEdit()
        self.search.setPlaceholderText("파일명 또는 메모 검색")
        self.table = QTableWidget(0, 4)
        self.table.setHorizontalHeaderLabels(["파일명", "상대 경로", "메모", "카테고리"])
        self.table.setSelectionBehavior(QAbstractItemView.SelectionBehavior.SelectRows)
        self.table.setSelectionMode(QAbstractItemView.SelectionMode.SingleSelection)
        self.table.setEditTriggers(QAbstractItemView.EditTrigger.NoEditTriggers)
        self.table.horizontalHeader().setStretchLastSection(True)

        self.memo_input = QLineEdit()
        self.memo_input.setPlaceholderText("선택한 파일의 메모")
        self.apply_button = QPushButton("메모 반영")
        self.manual_button = QPushButton("보관 지정")
        self.clear_button = QPushButton("수동 분류 해제")
        self.save_button = QPushButton("JSON 저장")
        choose_button = QPushButton("폴더 선택")
        reload_button = QPushButton("새로고침")

        folders = QHBoxLayout()
        folders.addWidget(choose_button)
        folders.addWidget(reload_button)
        folders.addWidget(self.folder_label, 1)
        edits = QHBoxLayout()
        for widget in (
            self.memo_input, self.apply_button, self.manual_button,
            self.clear_button, self.save_button,
        ):
            edits.addWidget(widget)
        layout = QVBoxLayout(self)
        layout.addLayout(folders)
        layout.addWidget(self.search)
        layout.addWidget(self.table)
        layout.addLayout(edits)
        layout.addWidget(self.status)

        choose_button.clicked.connect(self.choose_folder)
        reload_button.clicked.connect(self.reload_folder)
        self.search.textChanged.connect(self.refresh_table)
        self.table.itemSelectionChanged.connect(self.show_selection)
        self.apply_button.clicked.connect(self.apply_memo)
        self.manual_button.clicked.connect(partial(self.set_manual_category, "보관"))
        self.clear_button.clicked.connect(partial(self.set_manual_category, ""))
        self.save_button.clicked.connect(self.save)
        self.load()
        self.refresh_table()

    def choose_folder(self):
        start = self.root or SAMPLE_DIR
        folder = QFileDialog.getExistingDirectory(self, "폴더 선택", str(start))
        if folder:
            self.scan(Path(folder).resolve())

    def reload_folder(self):
        if self.root is not None:
            self.scan(self.root)

    def scan(self, root):
        # 실습 범위는 별도의 작은 샘플 폴더입니다.
        try:
            if not root.is_dir():
                raise OSError("선택한 폴더를 찾을 수 없습니다.")
            files = sorted(
                path for path in root.rglob("*")
                if path.is_file() and path != DATA_FILE
            )
        except OSError as error:
            QMessageBox.warning(self, "파일 탐색", str(error))
            return
        self.root = root
        self.files = files
        self.folder_label.setText(str(root))
        self.refresh_table()

    def selected_path(self):
        # LAB 11.1
        return None

    def refresh_table(self):
        selected = self.selected_path()
        keyword = self.search.text().strip().casefold()
        matching = []
        for path in self.files:
            info = self.metadata.get(str(path), {})
            memo = info.get("memo", "")
            if keyword in path.name.casefold() or keyword in memo.casefold():
                matching.append((path, memo, category_for(path, info)))

        self.table.blockSignals(True)
        try:
            self.table.setRowCount(0)
            self.table.setRowCount(len(matching))
            for row, (path, memo, category) in enumerate(matching):
                file_item = QTableWidgetItem(path.name)
                file_item.setData(Qt.ItemDataRole.UserRole, str(path))
                self.table.setItem(row, 0, file_item)
                self.table.setItem(row, 1, QTableWidgetItem(path.relative_to(self.root).as_posix()))
                self.table.setItem(row, 2, QTableWidgetItem(memo))
                self.table.setItem(row, 3, QTableWidgetItem(category))
                if str(path) == selected:
                    self.table.selectRow(row)
        finally:
            self.table.blockSignals(False)
        self.show_selection()
        self.status.setText(f"전체 {len(self.files)}건 / 조회 {len(matching)}건")

    def show_selection(self):
        key = self.selected_path()
        self.memo_input.setText(self.metadata.get(key, {}).get("memo", ""))
        for widget in (
            self.memo_input, self.apply_button, self.manual_button, self.clear_button
        ):
            widget.setEnabled(key is not None)

    def apply_memo(self):
        # LAB 11.1
        pass

    def set_manual_category(self, category):
        # LAB 11.2
        pass

    def load(self):
        try:
            self.metadata = load_metadata(DATA_FILE)
        except (OSError, ValueError) as error:
            self.can_save = False
            QMessageBox.warning(self, "관리 정보 불러오기", str(error))
        self.save_button.setEnabled(self.can_save)

    def save(self):
        if not self.can_save:
            return
        try:
            save_metadata(DATA_FILE, self.metadata)
        except (OSError, NotImplementedError) as error:
            QMessageBox.warning(self, "관리 정보 저장", str(error))
            return
        self.status.setText(f"저장 완료 · {DATA_FILE.name}")


if __name__ == "__main__":
    app = QApplication([])
    window = FileManager()
    window.show()
    app.exec()
