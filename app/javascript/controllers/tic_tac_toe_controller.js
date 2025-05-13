// app/javascript/controllers/tic_tac_toe_controller.js
import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["mode"]

  connect() {
    console.log("✔️ TicTacToe controller connected")
    this.reset()
  }

  reset() {
    this.board   = Array(9).fill(null)
    this.current = "X"
    this.winner  = false
    this.cells   = this.element.querySelectorAll(".cell")

    this.cells.forEach(c => {
      c.textContent      = ""
      c.classList.remove("winner")
    })
  }

  play(e) {
    const idx = parseInt(e.currentTarget.dataset.ticTacToeCellValue)
    if (this.board[idx] || this.winner) return

    this.makeMove(idx, this.current)
    if (!this.checkWinner()) {
      this.togglePlayer()
      this.aiMoveIfNeeded()
    }
  }

  makeMove(idx, symbol) {
    this.board[idx]      = symbol
    this.cells[idx].textContent = symbol
  }

  togglePlayer() {
    this.current = this.current === "X" ? "O" : "X"
  }

  aiMoveIfNeeded() {
    const mode = this.modeTarget.value
    if (mode === "pvp" || this.current === "X") return

    let idx
    if (mode === "easy") {
      const empties = this.board.map((v,i) => v ? null : i).filter(i=>i!==null)
      idx = empties[Math.floor(Math.random()*empties.length)]
    } else {
      idx = this.findWinningMove(this.current)
          || this.findWinningMove(this.current==="X"?"O":"X")
          || (() => {
            const empties = this.board.map((v,i) => v ? null : i).filter(i=>i!==null)
            return empties[Math.floor(Math.random()*empties.length)]
          })()
    }

    if (idx != null) {
      this.makeMove(idx, this.current)
      if (!this.checkWinner()) this.togglePlayer()
    }
  }

  findWinningMove(sym) {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]

    for (let line of lines) {
      const [a,b,c] = line
      const vals = [this.board[a], this.board[b], this.board[c]]
      if (vals.filter(v=>v===sym).length === 2 && vals.includes(null)) {
        return line[vals.indexOf(null)]
      }
    }

    return null
  }

  checkWinner() {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]

    for (let [a,b,c] of lines) {
      if (this.board[a] &&
          this.board[a] === this.board[b] &&
          this.board[b] === this.board[c]) {
        this.winner = this.board[a]
        setTimeout(() => alert(`${this.winner} wins!`), 10)
        return true
      }
    }

    if (this.board.every(v => v)) {
      setTimeout(() => alert("It's a draw!"), 10)
      this.winner = "Draw"
      return true
    }

    return false
  }
}
