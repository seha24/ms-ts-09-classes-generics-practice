"use strict";
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//------------------------------ … -> 114. Adding an add Method
Object.defineProperty(exports, "__esModule", { value: true });
// class ListNode<T> {
//   next?: ListNode<T>;
//   constructor(public value: T) {}
// }
// class LinkedList<T> {
//   private root?: ListNode<T>;
//   private length = 0;
//   add(value: T) {
//     const node = new ListNode(value);
//     if (!this.root) {
//       this.root = node;
//     } else {
//       let current = this.root;
//       while (current.next) {
//         current = current.next;
//       }
//       current.next = node;
//     }
//     this.length++;
//   }
// }
// const numberList = new LinkedList<number>();
// const nameList = new LinkedList<string>();
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//------------------------------ 115. Adding Items More Efficiently
class ListNode {
    value;
    next;
    constructor(value) {
        this.value = value;
    }
}
class LinkedList {
    root;
    tail;
    length = 0;
    add(value) {
        const node = new ListNode(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        }
        else {
            this.tail.next = node;
            this.tail = node;
        }
        this.length++;
    }
}
const numberList = new LinkedList();
const nameList = new LinkedList();
//# sourceMappingURL=linked-list.js.map