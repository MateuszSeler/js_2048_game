'use strict';

class Navigation {
  constructor(broker, inputTopicName, actionTopicName) {
    this.broker = broker;
    this.inputTopicName = inputTopicName;
    this.actionTopicName = actionTopicName;

    this.broker[this.inputTopicName].on((payload) => {
      this.broker[this.actionTopicName].emit(payload);
    });
  }
}

export default Navigation;
