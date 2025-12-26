'use strict';

import Board from '../modules/Board.class';

class Game {
  /**
   * Creates a new game instance.
   *
   * @param {number[][]} initialState
   * The initial state of the board.
   * @default
   * [[0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0]]
   *
   * If passed, the board will be initialized with the provided
   * initial state.
   */
  constructor(
    initialState,
    broker,
    actionTopicName,
    mergeTopicName,
    cellChangeTopicName,
    statusChangeTopicName,
    scoreChangeTopicName,
  ) {
    this.board = new Board(
      initialState,
      broker,
      mergeTopicName,
      cellChangeTopicName,
    );
    this.score = 0;
    this.status = 'idle';
    this.broker = broker;
    this.actionTopicName = actionTopicName;
    this.mergeTopicName = mergeTopicName;
    this.statusChangeTopicName = statusChangeTopicName;
    this.scoreChangeTopicName = scoreChangeTopicName;

    this.broker[this.statusChangeTopicName].emit('idle');
    this.broker[this.scoreChangeTopicName].emit(this.score);

    this.broker[this.mergeTopicName].on((value) => {
      this.score += value;
      this.broker[this.scoreChangeTopicName].emit(this.score);
    });

    this.broker[this.actionTopicName].on((action) => {
      const actions = {
        button: () => {
          const buttonType = {
            idle: () => this.start(),
            playing: () => this.restart(),
            win: () => this.start(),
            lose: () => this.start(),
          };

          buttonType[this.status]?.();
        },

        left: () => this.moveLeft(),
        right: () => this.moveRight(),
        up: () => this.moveUp(),
        down: () => this.moveDown(),
      };

      actions[action]?.();
    });
  }

  moveLeft() {
    if (this.board.moveLeft()) {
      this.board.addNumber();
      this.check();
    }
  }

  moveRight() {
    if (this.board.moveRight()) {
      this.board.addNumber();
      this.check();
    }
  }

  moveUp() {
    if (this.board.moveUp()) {
      this.board.addNumber();
      this.check();
    }
  }

  moveDown() {
    if (this.board.moveDown()) {
      this.board.addNumber();
      this.check();
    }
  }

  /**
   * @returns {number}
   */
  getScore() {
    return this.score;
  }

  /**
   * @returns {number[][]}
   */
  getState() {
    return this.board.table;
  }

  /**
   * Returns the current game status.
   *
   * @returns {string} One of: 'idle', 'playing', 'win', 'lose'
   *
   * `idle` - the game has not started yet (the initial state);
   * `playing` - the game is in progress;
   * `win` - the game is won;
   * `lose` - the game is lost
   */
  getStatus() {
    return this.status;
  }

  /**
   * Starts the game.
   */
  start() {
    this.status = 'playing';
    this.board.addNumber().addNumber();
    this.broker[this.statusChangeTopicName].emit('start');
  }

  /**
   * Resets the game.
   */
  restart() {
    this.board.reset();
    this.score = 0;
    this.status = 'idle';
    this.broker[this.statusChangeTopicName].emit('idle');
  }

  check() {
    if (this.isVictory()) {
      this.status = 'win';
      this.broker[this.statusChangeTopicName].emit('win');
    } else if (this.isGameOver()) {
      this.status = 'lose';
      this.broker[this.statusChangeTopicName].emit('lose');
    } else {
      this.status = 'playing';
    }

    return this.status;
  }

  isVictory() {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (this.board.table[i][j] >= 2048) {
          return true;
        }
      }
    }

    return false;
  }

  isGameOver() {
    const t = this.board.table;

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (t[i][j] === 0) {
          return false;
        }
      }
    }

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        if (t[i][j] === t[i][j + 1]) {
          return false;
        }
      }
    }

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        if (t[i][j] === t[i + 1][j]) {
          return false;
        }
      }
    }

    return true;
  }
}

export default Game;
