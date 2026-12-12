/* =========================================================
   X & O (tic-tac-toe) — vs computer or a friend
   ========================================================= */
(function () {
  "use strict";

  const board = document.getElementById("xo-board");
  if (!board) return;

  const cells    = [...board.querySelectorAll(".xo-cell")];
  const statusEl = document.getElementById("xo-status");
  const winLine  = document.querySelector("#xo-winline line");
  const levelRow = document.getElementById("xo-level-row");
  const score    = { X: 0, O: 0, D: 0 };
  const scoreEl  = {
    X: document.getElementById("xo-score-x"),
    O: document.getElementById("xo-score-o"),
    D: document.getElementById("xo-score-d"),
  };
  const nameO = document.getElementById("xo-name-o");
  const nameX = document.getElementById("xo-name-x");

  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  const MARK_SVG = {
    X: '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="xo-stroke" d="M24 24 L76 76"/><path class="xo-stroke xo-stroke--2" d="M76 24 L24 76"/></svg>',
    O: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="xo-stroke" cx="50" cy="50" r="27"/></svg>',
  };

  let grid, turn, over, mode = "cpu", level = "medium", starter = "X", thinking = false;

  /* ── Rules ───────────────────────────────────────────── */
  function winnerOf(g) {
    for (const line of LINES) {
      const [a, b, c] = line;
      if (g[a] && g[a] === g[b] && g[a] === g[c]) return { mark: g[a], line };
    }
    return g.every(Boolean) ? { mark: "D" } : null;
  }

  function minimax(g, player, depth) {
    const w = winnerOf(g);
    if (w) return { score: w.mark === "O" ? 10 - depth : w.mark === "X" ? depth - 10 : 0 };
    let best = { score: player === "O" ? -Infinity : Infinity, idx: -1 };
    g.forEach((v, i) => {
      if (v) return;
      g[i] = player;
      const r = minimax(g, player === "O" ? "X" : "O", depth + 1);
      g[i] = null;
      if (player === "O" ? r.score > best.score : r.score < best.score) best = { score: r.score, idx: i };
    });
    return best;
  }

  function cpuPick() {
    const free = grid.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    const random = () => free[Math.floor(Math.random() * free.length)];
    if (level === "easy") return Math.random() < 0.25 ? minimax(grid.slice(), "O", 0).idx : random();
    if (level === "medium") return Math.random() < 0.7 ? minimax(grid.slice(), "O", 0).idx : random();
    return minimax(grid.slice(), "O", 0).idx;
  }

  /* ── Rendering ───────────────────────────────────────── */
  function label(i) {
    const pos = `Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}`;
    return grid[i] ? `${pos}, ${grid[i]}` : `${pos}, empty`;
  }

  function setStatus(html) { statusEl.innerHTML = `<span>${html}</span>`; }

  function promptForTurn() {
    if (mode === "cpu") {
      setStatus(turn === "X" ? "Your move. You are <b>X</b>." : "Computer is thinking…");
    } else {
      setStatus(`Player <b>${turn}</b>, your move.`);
    }
  }

  function drawWinLine(line) {
    const centre = (i) => [(i % 3) * 100 + 50, Math.floor(i / 3) * 100 + 50];
    const [x1, y1] = centre(line[0]);
    const [x2, y2] = centre(line[2]);
    // extend a little past the end cells
    const dx = (x2 - x1) * 0.18, dy = (y2 - y1) * 0.18;
    winLine.setAttribute("x1", x1 - dx); winLine.setAttribute("y1", y1 - dy);
    winLine.setAttribute("x2", x2 + dx); winLine.setAttribute("y2", y2 + dy);
    board.classList.add("has-winner");
  }

  function bump(key) {
    score[key] += 1;
    scoreEl[key].textContent = score[key];
    const box = scoreEl[key].closest(".xo-score");
    box.classList.remove("bump"); void box.offsetWidth; box.classList.add("bump");
  }

  /* ── Flow ────────────────────────────────────────────── */
  function place(i, mark) {
    grid[i] = mark;
    const cell = cells[i];
    cell.innerHTML = MARK_SVG[mark];
    cell.classList.add("filled", `is-${mark.toLowerCase()}`);
    cell.setAttribute("aria-label", label(i));
    cell.disabled = true;

    const w = winnerOf(grid);
    if (w) return finish(w);
    turn = mark === "X" ? "O" : "X";
    promptForTurn();
    if (mode === "cpu" && turn === "O") cpuTurn();
  }

  function cpuTurn() {
    thinking = true;
    board.classList.add("is-thinking");
    setTimeout(() => {
      thinking = false;
      board.classList.remove("is-thinking");
      if (!over) place(cpuPick(), "O");
    }, 420 + Math.random() * 300);
  }

  function finish(w) {
    over = true;
    cells.forEach((c) => (c.disabled = true));
    if (w.mark === "D") {
      bump("D");
      board.classList.add("is-draw");
      setStatus("It's a draw. Nobody blinked.");
      return;
    }
    w.line.forEach((i) => cells[i].classList.add("win"));
    drawWinLine(w.line);
    bump(w.mark);
    if (mode === "cpu") {
      setStatus(w.mark === "X" ? "You win! 🎉 Nicely played." : "Computer wins this one. Go again?");
    } else {
      setStatus(`Player <b>${w.mark}</b> wins! 🎉`);
    }
  }

  function newRound() {
    grid = Array(9).fill(null);
    over = false;
    board.classList.remove("has-winner", "is-draw", "is-thinking");
    cells.forEach((c, i) => {
      c.innerHTML = "";
      c.className = "xo-cell";
      c.disabled = false;
      c.setAttribute("aria-label", label(i));
    });
    // Alternate who opens each round so it stays fair
    turn = starter;
    starter = starter === "X" ? "O" : "X";
    promptForTurn();
    if (mode === "cpu" && turn === "O") cpuTurn();
  }

  function resetScore() {
    Object.keys(score).forEach((k) => { score[k] = 0; scoreEl[k].textContent = "0"; });
    starter = "X";
    newRound();
  }

  /* ── Events ──────────────────────────────────────────── */
  cells.forEach((cell, i) => {
    cell.addEventListener("click", () => {
      if (over || grid[i] || thinking) return;
      if (mode === "cpu" && turn !== "X") return;
      place(i, turn);
    });
    cell.addEventListener("keydown", (e) => {
      const move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 }[e.key];
      if (move === undefined) return;
      e.preventDefault();
      const next = (i + move + 9) % 9;
      cells[next].focus();
    });
  });

  function wireSeg(attr, onPick) {
    const btns = [...document.querySelectorAll(`.xo-seg [${attr}]`)];
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      onPick(b.getAttribute(attr));
    }));
  }

  wireSeg("data-mode", (m) => {
    mode = m;
    // keep the row in place (no layout jump), just switch it off
    levelRow.classList.toggle("is-off", m !== "cpu");
    levelRow.querySelectorAll("button").forEach((b) => (b.disabled = m !== "cpu"));
    levelRow.setAttribute("aria-disabled", String(m !== "cpu"));
    nameX.textContent = m === "cpu" ? "You" : "Player X";
    nameO.textContent = m === "cpu" ? "Computer" : "Player O";
    resetScore();
  });
  wireSeg("data-level", (l) => { level = l; resetScore(); });

  document.getElementById("xo-new").addEventListener("click", newRound);
  document.getElementById("xo-reset").addEventListener("click", resetScore);

  newRound();
})();
