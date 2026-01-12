import { Node, LinkedList } from "./linked-list.js";

const list = new LinkedList();

list.append("Dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.toString();
console.log(list.getSize(), list.getHead(), list.getTail());
list.at(3)
console.log(list.findIndex("snake"));
list.insertAt(2, "hedgehog", "blue bird", "crow");
list.toString();
