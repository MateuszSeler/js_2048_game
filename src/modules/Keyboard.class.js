'use strict';

class Keyboard {
  constructor(broker, inputTopicName) {
    this.broker = broker;
    this.inputTopicName = inputTopicName;

    document.addEventListener('keydown', (eventName) => {
      if (eventName.key === 'ArrowLeft') {
        this.broker[this.inputTopicName].emit('left');
      }

      if (eventName.key === 'ArrowRight') {
        this.broker[this.inputTopicName].emit('right');
      }

      if (eventName.key === 'ArrowUp') {
        this.broker[this.inputTopicName].emit('up');
      }

      if (eventName.key === 'ArrowDown') {
        this.broker[this.inputTopicName].emit('down');
      }
    });
  }
}

export default Keyboard;
