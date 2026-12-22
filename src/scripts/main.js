'use strict';

const food = {
  Drink: {
    Wine: {},
    Schnaps: {},
  },

  Fruit: {
    Red: {
      Cherry: {},
      Strawberry: {},
    },
    Yellow: {
      Banana: {},
      Pineapple: {},
    },
  },
};

const tree = document.querySelector('#tree');

function createTree(element, data) {
  const ul = document.createElement('ul');

  element.append(ul);

  for (const f in data) {
    const li = document.createElement('li');

    ul.append(li);
    li.textContent = f;

    if (typeof data[f] === 'object') {
      createTree(li, data[f]);
    }
  }
}

createTree(tree, food);
