# How do Generics allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

## Introduction

Generics in TypeScript allow you to build reusable functions and components that maintain strict type checking regardless of the input data type. Instead of creating separate logic for different data types, generics let you write one flexible and reusable structure while still preserving type safety.

---

## Example

```ts
type Coordinates<X, Y> = [X, Y];
```
This is a generic tuple type.

It means you don’t care what types `X` and `Y` are yet — they will be decided later. So `X` and `Y` are placeholders.

Instead of writing separate types like:

```ts
type NumCoordinates = [number, number];
type StrCoordinates = [string, string];
```

You write ONE generic version:

```ts
type Coordinates<X, Y> = [X, Y];
```

Now it works for ANY type combination.

---

```ts
const coordinates1: Coordinates<number, number> = [20, 30];
```

Here TypeScript replaces:

- X = number
- Y = number

So it becomes:

```ts
[number, number]
```

This is valid because both values are numbers.

You can also use different types:

```ts
const coordinates2: Coordinates<string, string> = ["20", "30"];
```

Here TypeScript replaces:

- X = string
- Y = string

So it becomes:

```ts
[string, string]
```

This is valid because both values are strings.

---


Generics let you write a single reusable piece of logic instead of duplicating code. This makes your code more flexible and maintainable while still keeping type safety.



## Conclusion

Generics are one of the most powerful features in TypeScript because they help developers create reusable and flexible code without losing type safety. By using placeholders like `X` and `Y`, TypeScript can adapt the same structure to different data types while still ensuring that the correct types are used throughout the program.