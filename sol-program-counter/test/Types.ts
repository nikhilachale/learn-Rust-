import * as borsh from "borsh";

export class CounterAccount {
  count: number;

  constructor({ count }: { count: number }) {
    this.count = count;
  }

  add() {
    this.count += 1;
  }

  sub() {
    this.count -= 1;
  }
}

export const schema = {
  struct: {
    count: "u32",
  },
};

export const Counter_Size = borsh.serialize(
  schema,
  new CounterAccount({ count: 0 })
).length;

console.log(
  "Counter Size:",
  borsh.serialize(
    schema,
    new CounterAccount({ count: 256 })
  ).length
);