import { OrderedPriorityQueue } from "./mod.ts";
import { assertEquals } from "jsr:@std/assert@1.0.18";

type Foo = {
  kind: string;
  name: string;
};

Deno.test("test order", () => {
  const queue = new OrderedPriorityQueue<Foo>((foo) => foo.kind);

  const foo1 = { kind: "2", name: "foo1" };
  const foo2 = { kind: "3", name: "foo2" };
  const foo3 = { kind: "2", name: "foo3" };
  const foo4 = { kind: "1", name: "foo4" };

  queue.enqueue(foo1).enqueue(foo2).enqueue(foo3).enqueue(foo4);

  assertEquals(queue.dequeue(), foo2);
  assertEquals(queue.dequeue(), foo1);
  assertEquals(queue.dequeue(), foo3);
  assertEquals(queue.dequeue(), foo4);
  assertEquals(queue.dequeue(), null);
  assertEquals(queue.isEmpty(), true);
});
