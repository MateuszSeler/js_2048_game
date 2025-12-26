'use strict';

class Button {
  constructor(broker, inputTopicName) {
    this.broker = broker;
    this.inputTopicName = inputTopicName;

    document.querySelector('.button').addEventListener('click', () => {
      this.broker[this.inputTopicName].emit('button');
    });
  }
}

export default Button;
