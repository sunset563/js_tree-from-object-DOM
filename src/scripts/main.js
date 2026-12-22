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

const div = document.createElement('div');

document.body.append(div);

div.setAttribute('id', 'tree');

const tree = document.querySelector('#tree');

function createTree(element, data) {
  const ul = document.createElement('ul');

  element.append(ul);

  for (const f in data) {
    const li = document.createElement('li');

    ul.append(li);
    li.textContent = f;

    if (typeof data[f] === 'object' && Object.keys(data[f]).length !== 0) {
      createTree(li, data[f]);
    }
  }
}

createTree(tree, food);
