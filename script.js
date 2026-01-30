class CodeBreakerGame {
    constructor() {
        this.answer = [];
        this.history = [];
        this.lockedCells = new Set();
        this.init();
    }

    init() {
        this.generateAnswer();
        this.setupEventListeners();
        this.clearBoard();
    }

    generateAnswer() {
        // 1-9の数字からランダムに9個選んで重複なしで配置
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        this.answer = [];

        for (let i = 0; i < 9; i++) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            this.answer.push(numbers[randomIndex]);
            numbers.splice(randomIndex, 1);
        }

        console.log('答え:', this.answer); // デバッグ用
    }

    setupEventListeners() {
        document.getElementById('submit-btn').addEventListener('click', () => this.submitGuess());
        document.getElementById('new-game-btn').addEventListener('click', () => this.newGame());

        // Enterキーでも確定できるように
        document.querySelectorAll('.cell').forEach(cell => {
            cell.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.submitGuess();
                }
            });

            // リアルタイム重複チェック
            cell.addEventListener('input', () => this.checkDuplicates());
            cell.addEventListener('focus', () => this.checkDuplicates());
            cell.addEventListener('blur', () => this.checkDuplicates());
        });

        // 星のクリックイベント
        document.querySelectorAll('.star').forEach(star => {
            star.addEventListener('click', (e) => {
                const row = e.target.getAttribute('data-row');
                const col = e.target.getAttribute('data-col');
                this.toggleLock(row, col);
            });
        });
    }

    clearBoard() {
        document.querySelectorAll('.cell').forEach(cell => {
            cell.value = '';
            cell.classList.remove('locked', 'duplicate');
            cell.disabled = false;
        });
        document.querySelectorAll('.star').forEach(star => {
            star.classList.remove('locked');
        });
        this.lockedCells.clear();
        this.clearHints();
        document.getElementById('message').textContent = '';
        document.getElementById('history-list').innerHTML = '';
    }

    clearHints() {
        for (let i = 0; i < 3; i++) {
            document.getElementById(`row-${i}-hint`).textContent = 'H:- B:-';
            document.getElementById(`col-${i}-hint`).textContent = 'H:- B:-';
        }
    }

    getCurrentGuess() {
        const guess = [];
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
                const value = parseInt(cell.value);
                if (isNaN(value) || value < 1 || value > 9) {
                    return null;
                }
                guess.push(value);
            }
        }
        return guess;
    }

    calculateHints(guess) {
        const hints = {
            rows: [],
            cols: []
        };

        // 行のヒント計算
        for (let row = 0; row < 3; row++) {
            let h = 0, b = 0;
            const rowGuess = guess.slice(row * 3, (row + 1) * 3);
            const rowAnswer = this.answer.slice(row * 3, (row + 1) * 3);

            // H: 正しい位置の数字
            for (let col = 0; col < 3; col++) {
                if (rowGuess[col] === rowAnswer[col]) {
                    h++;
                }
            }

            // B: 正しい数字だが間違った位置
            for (let col = 0; col < 3; col++) {
                if (rowGuess[col] !== rowAnswer[col] && rowAnswer.includes(rowGuess[col])) {
                    b++;
                }
            }

            hints.rows.push({ h, b });
        }

        // 列のヒント計算
        for (let col = 0; col < 3; col++) {
            let h = 0, b = 0;
            const colGuess = [guess[col], guess[col + 3], guess[col + 6]];
            const colAnswer = [this.answer[col], this.answer[col + 3], this.answer[col + 6]];

            // H: 正しい位置の数字
            for (let row = 0; row < 3; row++) {
                if (colGuess[row] === colAnswer[row]) {
                    h++;
                }
            }

            // B: 正しい数字だが間違った位置
            for (let row = 0; row < 3; row++) {
                if (colGuess[row] !== colAnswer[row] && colAnswer.includes(colGuess[row])) {
                    b++;
                }
            }

            hints.cols.push({ h, b });
        }

        return hints;
    }

    displayHints(hints) {
        // 行のヒント表示
        for (let i = 0; i < 3; i++) {
            document.getElementById(`row-${i}-hint`).textContent =
                `H:${hints.rows[i].h} B:${hints.rows[i].b}`;
        }

        // 列のヒント表示
        for (let i = 0; i < 3; i++) {
            document.getElementById(`col-${i}-hint`).textContent =
                `H:${hints.cols[i].h} B:${hints.cols[i].b}`;
        }
    }

    addToHistory(guess, hints) {
        const historyItem = {
            guess: [...guess],
            hints: JSON.parse(JSON.stringify(hints)),
            attempt: this.history.length + 1
        };

        this.history.push(historyItem);
        this.displayHistory();
    }

    displayHistory() {
        const historyList = document.getElementById('history-list');
        historyList.innerHTML = '';

        this.history.forEach((item, index) => {
            const historyDiv = document.createElement('div');
            historyDiv.className = 'history-item';

            const attemptDiv = document.createElement('div');
            attemptDiv.className = 'history-attempt';
            attemptDiv.textContent = `試行 ${item.attempt}:`;

            const gridContainer = document.createElement('div');
            gridContainer.className = 'history-grid-container';

            // 空のセル
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'history-empty';
            gridContainer.appendChild(emptyDiv);

            // 列ヒント
            for (let col = 0; col < 3; col++) {
                const colHintDiv = document.createElement('div');
                colHintDiv.className = 'history-col-hint';
                colHintDiv.textContent = `H:${item.hints.cols[col].h} B:${item.hints.cols[col].b}`;
                gridContainer.appendChild(colHintDiv);
            }

            // 各行
            for (let row = 0; row < 3; row++) {
                // 行ヒント
                const rowHintDiv = document.createElement('div');
                rowHintDiv.className = 'history-row-hint';
                rowHintDiv.textContent = `H:${item.hints.rows[row].h} B:${item.hints.rows[row].b}`;
                gridContainer.appendChild(rowHintDiv);

                // セル
                for (let col = 0; col < 3; col++) {
                    const cellDiv = document.createElement('div');
                    cellDiv.className = 'history-cell';
                    cellDiv.textContent = item.guess[row * 3 + col];
                    gridContainer.appendChild(cellDiv);
                }
            }

            historyDiv.appendChild(attemptDiv);
            historyDiv.appendChild(gridContainer);
            historyList.appendChild(historyDiv);
        });
    }

    checkDuplicates() {
        const cells = document.querySelectorAll('.cell');
        const values = [];
        const duplicates = new Set();

        // 全ての値を収集
        cells.forEach(cell => {
            const value = cell.value;
            if (value && value >= 1 && value <= 9) {
                values.push(value);
            }
        });

        // 重複を見つける
        const seen = new Set();
        values.forEach(value => {
            if (seen.has(value)) {
                duplicates.add(value);
            }
            seen.add(value);
        });

        // セルの背景色を更新
        cells.forEach(cell => {
            const value = cell.value;
            if (value && duplicates.has(value)) {
                cell.classList.add('duplicate');
            } else {
                cell.classList.remove('duplicate');
            }
        });
    }

    toggleLock(row, col) {
        const cellKey = `${row}-${col}`;
        const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"].cell`);
        const star = document.querySelector(`[data-row="${row}"][data-col="${col}"].star`);

        if (this.lockedCells.has(cellKey)) {
            // アンロック
            this.lockedCells.delete(cellKey);
            cell.classList.remove('locked');
            cell.disabled = false;
            star.classList.remove('locked');
        } else {
            // ロック
            this.lockedCells.add(cellKey);
            cell.classList.add('locked');
            cell.disabled = true;
            star.classList.add('locked');
        }
    }

    checkWin(guess) {
        return JSON.stringify(guess) === JSON.stringify(this.answer);
    }

    submitGuess() {
        const guess = this.getCurrentGuess();

        if (!guess) {
            this.showMessage('すべてのマスに1-9の数字を入力してください', 'error');
            return;
        }

        // 重複チェック
        const uniqueNumbers = new Set(guess);
        if (uniqueNumbers.size !== 9) {
            this.showMessage('数字は重複できません', 'error');
            return;
        }

        const hints = this.calculateHints(guess);
        this.displayHints(hints);
        this.addToHistory(guess, hints);

        if (this.checkWin(guess)) {
            this.showMessage(`おめでとうございます！${this.history.length}回でクリアしました！`, 'success');
        } else {
            this.showMessage('もう一度挑戦してください', '');
        }
    }

    showMessage(text, type) {
        const messageDiv = document.getElementById('message');
        messageDiv.textContent = text;
        messageDiv.className = type;
    }

    newGame() {
        this.history = [];
        this.generateAnswer();
        this.clearBoard();
        this.showMessage('新しいゲームを開始しました', '');
    }
}

// ゲーム開始
document.addEventListener('DOMContentLoaded', () => {
    new CodeBreakerGame();
});