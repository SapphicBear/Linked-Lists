export class Node {
  constructor(data = null, next = null) {
    this.data = data;
    this.next = next;
  }
};
export class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
  append(data) {
    let node = new Node(data);
    if (this.size === 0) {
      this.head = node;
      this.tail = node;
    } else {
      let prevTail = this.tail;
      prevTail.next = node;
      this.tail = node;
    }
    this.size++;

  }
  prepend(node) {
    if (this.size !== 0) {
      let prevHead = this.head;
      this.head = node;
      node.next = prevHead;
    } else {
      this.head = node;
      this.tail = node;
    }
    this.size++;
  }
  getSize() {
    return this.size;
  }
  
  getHead() {
    return this.size === 0 ? "The list is empty" : this.head.data;
  }

  getTail() {
    return this.size === 0 ? "The list is empty" : this.tail.data;
  }

  at(index) {
    if (index > this.size - 1) {
      throw new RangeError("Index too large")
    }
    // Loop over all nexts until the "index" number is reached
    let search = this.head;
    let i = 0;
    for (i; i < index; i++) {
      if (search.next !== null) {
        search = search.next;
      } 
    }
    console.log(`Data: ${search.data}`);
    }

  pop() {
    if (this.size === 0) {
      throw new Error("List is empty");
    }
    let item = this.head;
    for (let i = 1; i < this.size; i++) {
      if (item.next === this.tail) {
        item.next = null;
        this.tail = item;
        this.size--;
        break;
      } else {
        item = item.next;
      }
    }
  }

  contains(data) {
    if (this.head.data === data) {
      return true;
    } else if (this.tail.data === data) {
      return true;
    }
    let item = this.head;
    for (let i = 1; i < this.size; i++) {
      if (item.data === data) {
        return true;
      } else if (item.next !== null){
        item = item.next;
      }
    }
    return false;
  }

  findIndex(data) {
    if (this.head.data == data) {
      return 1;
    } else if (this.tail.data == data) {
      return this.size;
    } else {
      let item = this.head;
      let i = 1;
    for (i; i < this.size; i++) {
      if (item.data == data) {
        return i;
      } else if (item.next !== null) {
          item = item.next;
      }
    }
      return -1;
    }
  }
  
  toString() {
    if (this.size == 0) {
      return "";
    }
    let item = this.head;
    let elements = [];
    for (let i = 0; i < this.size; i++) {
      elements.push(`(${item.data})`);
      if (item.next !== null) {
        item = item.next;
      }
    }
    elements.push(`null`);
    console.log(elements.join(" -> "))
  }

  insertAt(index, ...values) {
    let item = this.head;
    let i = 0;
    for (i; i < this.size; i++) {
      if (index == 0) {
        for (let value of values) {
          let previousHead = this.head;
          this.head = new Node(value, previousHead);
          this.size++;
        }
        break;
      } else if (index == this.size) {
          for (let value of values) {
            const Prevtail = this.tail;
            this.tail.next = new Node(value);
            this.tail = Prevtail.next;
            this.size++;
        }
        break;
      }
      if (i + 1 === index) {
        for (let value of values) {
          const prevItem = item.next;
          item.next = new Node(value, prevItem);
          this.size++;
        }
        break;
      } else {
        item = item.next;
      }
    }
  }

  removeAt(index) {
    let item = this.head;
    let i = 1;
    for (i; i < this.size; i++) {
      if (index === 0 || index === 1) {
        this.head = this.head.next;
        this.size--;
        break;
      } else if (index === this.size) {
        this.pop();
        break;
      }
      if (i + 1 === index) {
        const current = item;
        const next = item.next.next;
        item.next = next;
        this.size--;
        break;
      }

      item = item.next;
    }
  }
};


