'use strict';

class Renderer {
  constructor(
    broker,
    changeTopicName,
    scoreChangeTopicName,
    statusChangeTopicName,
  ) {
    this.broker = broker;
    this.changeTopicName = changeTopicName;
    this.scoreChangeTopicName = scoreChangeTopicName;
    this.statusChangeTopicName = statusChangeTopicName;

    this.message = document.querySelector('.message');

    this.button = document.querySelector('.button');

    this.score = document.querySelector('.game-score');

    this.cells = [...document.querySelectorAll('.field-row')].map((row) => [
      ...row.children,
    ]);

    this.broker[this.changeTopicName].on((change) => this.renderCell(change));

    this.broker[this.scoreChangeTopicName].on((score) => {
      this.renderScore(score);
    });

    this.broker[this.statusChangeTopicName].on((statusName) => {
      const statuses = {
        idle: () => {
          this.renderButton('start');
          this.renderMessage('start');
        },

        start: () => {
          this.renderButton('restart');
          this.renderMessage('');
        },

        win: () => {
          this.renderButton('start');
          this.renderMessage('win');
        },

        lose: () => {
          this.renderButton('start');
          this.renderMessage('lose');
        },
      };

      statuses[statusName]?.();
    });
  }

  renderCell(change) {
    const cell = this.cells[change.x][change.y];

    cell.className = 'field-cell';

    if (change.value !== 0) {
      cell.classList.add(`field-cell--${change.value}`);
    }
  }

  renderScore(score) {
    this.score.dataset.score = score;
  }

  renderButton(buttonName) {
    this.button.className = `button button__${buttonName}`;
  }

  renderMessage(statusName) {
    this.message.className = `message message__${statusName}`;
  }
}

export default Renderer;
