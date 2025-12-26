'use strict';

class EventEmitter {
  constructor() {
    this.listeners = [];
  }

  on(callback) {
    this.listeners.push(callback);
  }

  emit(payload) {
    this.listeners.forEach((callback) => callback(payload));
  }
}

export default EventEmitter;
