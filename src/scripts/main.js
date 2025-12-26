'use strict';
/* eslint-disable no-new */

// Uncomment the next lines to use your game instance in the browser
import Broker from '../modules/Broker.class';
import Button from '../modules/Button.class';
import Game from '../modules/Game.class';
import Keyboard from '../modules/Keyboard.class';
import Navigation from '../modules/Navigation.class';
import Render from '../modules/Render.class';

const inputTopicName = 'click';
const actionTopicName = 'action';
const mergeTopicName = 'merge';
const cellChangeTopicName = 'change';
const statusChangeTopicName = 'status';
const scoreChangeTopicName = 'score';
const initialState = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

const broker = new Broker();

broker.addTopic(inputTopicName);
broker.addTopic(actionTopicName);
broker.addTopic(mergeTopicName);
broker.addTopic(cellChangeTopicName);
broker.addTopic(statusChangeTopicName);
broker.addTopic(scoreChangeTopicName);

new Navigation(broker, inputTopicName, actionTopicName);

new Render(
  broker,
  cellChangeTopicName,
  scoreChangeTopicName,
  statusChangeTopicName,
);

new Game(
  initialState,
  broker,
  actionTopicName,
  mergeTopicName,
  cellChangeTopicName,
  statusChangeTopicName,
  scoreChangeTopicName,
);

new Button(broker, inputTopicName);
new Keyboard(broker, inputTopicName);
