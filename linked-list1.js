"use strict";
/*
110. Module Introduction
111. What Is A Linked List
112. Creating List & Node Classes
113. Making the Class Generic
114. Adding an add Method
115. Adding Items More Efficiently
116. Accessing the Data & Compiling + Running the Code
117. Finishing the Linked List

*/
Object.defineProperty(exports, "__esModule", { value: true });
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//------------------------------ … -> 114. Adding an add Method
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
// class ListNode<T> {
//   next?: ListNode<T>;
//   constructor(public value: T) {}
// }
// class LinkedList<T> {
//   private root?: ListNode<T>;
//   private tail?: ListNode<T>;
//   private length = 0;
//   add(value: T) {
//     const node = new ListNode(value);
//     if (!this.root || !this.tail) {
//       this.root = node;
//       this.tail = node;
//     } else {
//       this.tail.next = node;
//       this.tail = node;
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
//------------------------------ 116. Accessing the Data & Compiling + Running the Code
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
    getNumberOfElements() {
        return this.length;
    }
    print() {
        let current = this.root;
        while (current) {
            console.log(current.value);
            current = current.next;
        }
    }
}
const numberList = new LinkedList();
numberList.add(10);
numberList.add(20);
numberList.add(-2.5);
numberList.add(30);
console.log('LinkedList length: ', numberList.getNumberOfElements());
numberList.print();
const nameList = new LinkedList();
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//--------------------------------------------------------------------------------------------
//------------------------------ 117. Finishing the Linked List
//# sourceMappingURL=linked-list1.js.map