import {
  IGetCompareValue,
  PriorityQueue,
} from "npm:@datastructures-js/priority-queue@6.3.5";

interface Item<T> {
  inner: T;
  order: number;
}

export class OrderedPriorityQueue<T> {
  #queue: PriorityQueue<Item<T>>;
  #order = 0;

  constructor(options: IGetCompareValue<T>) {
    this.#queue = new PriorityQueue((i1, i2) => {
      const p1 = options(i1.inner);
      const p2 = options(i2.inner);
      const o1 = i1.order;
      const o2 = i2.order;

      if (p1 > p2) return -1;
      if (p1 < p2) return 1;
      return o1 < o2 ? -1 : 1;
    });
  }

  enqueue(value: T): OrderedPriorityQueue<T> {
    this.#queue.enqueue({ inner: value, order: this.#order++ });
    return this;
  }

  // alias of enqueue
  push(value: T): OrderedPriorityQueue<T> {
    return this, this.enqueue(value);
  }

  dequeue(): T | null {
    const item = this.#queue.dequeue();
    if (!item) return item;
    return item.inner;
  }

  front(): T | null {
    const item = this.#queue.front();
    if (!item) return item;
    return item.inner;
  }

  back(): T | null {
    const item = this.#queue.back();
    if (!item) return item;
    return item.inner;
  }

  remove(callback: (value: T) => boolean): T[] {
    return this.#queue
      .remove((item) => callback(item.inner))
      .map((item) => item.inner);
  }

  contains(callback: (value: T) => boolean): boolean {
    return this.#queue
      .contains((item) => callback(item.inner));
  }

  isEmpty(): boolean {
    return this.#queue.isEmpty();
  }

  size(): number {
    return this.#queue.size();
  }

  clear() {
    this.#queue.clear();
  }

  toArray(): T[] {
    return this.#queue.toArray().map((item) => item.inner);
  }

  // TODO: fromArray

  [Symbol.iterator](): Iterator<T> {
    return Iterator.from(this.#queue[Symbol.iterator]())
      .map((item) => item.inner);
  }
}
