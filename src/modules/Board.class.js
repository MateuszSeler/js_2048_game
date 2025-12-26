'use strict';

class Board {
  constructor(initialState, broker, mergeTopicName, cellChangeTopicName) {
    this.table = this.clone(initialState);
    this.changeRegister = this.clone(initialState);
    this.broker = broker;
    this.mergeTopicName = mergeTopicName;
    this.cellChangeTopicName = cellChangeTopicName;
  }

  addNumber() {
    const empty = [];

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (this.changeRegister[i][j] === 0) {
          empty.push([i, j]);
        }
      }
    }

    if (empty.length === 0) {
      return this;
    }

    const [x, y] = empty[Math.floor(Math.random() * empty.length)];

    const value = Math.random() < 0.9 ? 2 : 4;

    this.changeRegister[x][y] = value;

    this.checkChanges();

    return this;
  }

  reset() {
    this.changeRegister = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];

    this.checkChanges();

    return this;
  }

  moveLeft() {
    this.allLeft();

    return this.checkChanges();
  }

  moveRight() {
    this.allRight();

    return this.checkChanges();
  }

  moveUp() {
    this.allUp();

    return this.checkChanges();
  }

  moveDown() {
    this.allDown();

    return this.checkChanges();
  }

  allLeft() {
    for (let i = 0; i < 4; i++) {
      this.changeRegister[i] = this.addZeros(
        this.merge(this.removeZeros(this.changeRegister[i])),
      );
    }

    return this;
  }

  allRight() {
    for (let i = 0; i < 4; i++) {
      this.changeRegister[i].reverse();

      this.changeRegister[i] = this.addZeros(
        this.merge(this.removeZeros(this.changeRegister[i])),
      );

      this.changeRegister[i].reverse();
    }

    return this;
  }

  allUp() {
    this.tap().allLeft().tap();

    return this;
  }

  allDown() {
    this.tap().allRight().tap();

    return this;
  }

  tap() {
    const result = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        result[i][j] = this.changeRegister[j][i];
      }
    }

    this.changeRegister = result;

    return this;
  }

  removeZeros(array) {
    const result = [];

    for (const number of array) {
      if (number !== 0) {
        result.push(number);
      }
    }

    return result;
  }

  merge(array) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
      if (array[i] === array[i + 1]) {
        const value = array[i] * 2;

        result.push(value);
        this.broker[this.mergeTopicName].emit(value);
        i++;
      } else {
        result.push(array[i]);
      }
    }

    return result;
  }

  addZeros(array) {
    const result = [...array];

    for (let i = array.length; i < 4; i++) {
      result.push(0);
    }

    return result;
  }

  clone(table) {
    return table.map((row) => [...row]);
  }

  checkChanges() {
    let isChanged = false;

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (this.table[i][j] !== this.changeRegister[i][j]) {
          isChanged = true;

          this.broker[this.cellChangeTopicName].emit({
            x: i,
            y: j,
            value: this.changeRegister[i][j],
          });

          this.table[i][j] = this.changeRegister[i][j];
        }
      }
    }

    return isChanged;
  }
}

export default Board;
