'use strict';

import EventEmitter from './EventEmitter.class.js';

class Broker {
  addTopic(topicName) {
    this[topicName] = new EventEmitter();
  }
}

export default Broker;
