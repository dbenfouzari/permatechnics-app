/**
 * Type `Option` represents an optional value: every `Option` is either `Some` and contains
 * a value, or `None`, and does not. `Option` types are very common.
 *
 * This file includes a non-exhaustive list of available functions used with an `Option`
 * type. If more need to be included, this documentation will stay up-to-date.
 *
 * @see [Option - Rust](https://doc.rust-lang.org/std/option/enum.Option.html) Most of the functions here
 * are heavily inspired from Rust
 *
 * @packageDocumentation
 */

import { pipe } from "@/libs/std/pipe.ts";
import { Result } from "@/libs/std/Result.ts";

export namespace Option {
  /**
   * Some value of type `T`.
   * @typeParam T Value type that is contained into this Option
   * @example
   * const someOption: Option.Some<number> = Option.some(5);
   */
  export interface Some<T> {
    _tag: "Some";
    // Value that is contained into this Option
    value: T;
  }

  /**
   * No value.
   */
  export interface None {
    _tag: "None";
  }

  /**
   * Optional values.
   *
   * Type `Option` represents an optional value: every `Option`
   * is either `Some` and contains a value, or `None`, and
   * does not. `Option` types are very common, as
   * they have a number of uses.
   *
   * `Option`s are commonly paired with {@link match pattern matching} to query the presence
   * of a value and take action, always accounting for the `None` case.
   *
   * @typeParam T Value type that may be contained into this Option.
   * @example Define an `Option` that actually is a `Some<number`
   * ```ts
   * const option: Option.Option<number> = Option.some(5);
   * ```
   *
   * @example Define an `Option` that actually is a `None`
   * ```ts
   * const option: Option.Option<number> = Option.none;
   * ```
   */
  export type Option<T> = Option.Some<T> | None;
}

/**
 * Create a `Some<T>` option.
 * @param value - the value you want to give to the `Option` of type `T`.
 * @typeParam T Value type that may be contained into this Option.
 *
 * @example
 * ```ts
 * const maybeNumber = Option.some(5);
 * const maybeNumberWithType: Option.Option<number> = Option.some(5);
 * ```
 * @returns An `Option<T>` that actually is a `Some<T>`
 */
function some<T>(value: T): Option.Option<T> {
  return {
    _tag: "Some",
    value: value,
  };
}

/**
 * Create a `None` option.
 * @example
 * ```ts
 * const maybeNumber = Option.none; // Type is `Option<never>`
 * const maybeNumberWithType: Option.Option<number> = Option.none; // Type is `Option<number>`
 * ```
 * @returns an `Option<T>` that actually is a `None`
 */
const none: Option.Option<never> = {
  _tag: "None",
};

/**
 * Returns `true` if the option is a `Some` value.
 *
 * This is a type guard, see examples below.
 *
 * @param option The option that you want to know if it's a `Some<T>` value.
 * @typeParam T Value type that is contained into given `Option`
 * @example
 * const x: Option.Option<number> = some(2);
 * assert.equal(isSome(x), true);
 *
 * const x: Option.Option<number> = none;
 * assert.equal(isSome(x), false);
 *
 * @example As a type guard
 * ```ts
 * const x: Option.Option<number> = Option.some(2);
 *
 * if (Option.isSome(x)) {
 *   x // Option.Some<number>
 * } else {
 *   x // None
 * }
 * ```
 */
function isSome<T>(option: Option.Option<T>): option is Option.Some<T> {
  return option._tag === "Some";
}

/**
 * Returns `true` if the option is a `None` value.
 *
 * This is a type guard, see examples below.
 * @param option The option that you want to know if it's a `None` value.
 * @typeParam T Value type that is contained into given `Option`
 * @example
 * const x: Option.Option<number> = some(2);
 * assert.equal(isNone(x), false);
 *
 * const x: Option.Option<number> = none;
 * assert.equal(isNone(x), true);
 * @example As a type guard
 * ```ts
 * const x: Option.Option<number> = Option.some(2);
 *
 * if (Option.isNone(x)) {
 *   x // None
 * } else {
 *   x // Option.Some<number>
 * }
 * ```
 */
function isNone<T>(option: Option.Option<T>): option is Option.None {
  return option._tag === "None";
}

/**
 * This is a pattern matching utility.
 *
 * When you want to do something with both a `Some<T>` and a `None` value,
 * you can use this `Option.matchPipe` function.
 * @typeParam T Value type that is contained into given `Option`
 * @typeParam RS Value type returned by `match.fns.some`
 * @typeParam RN Value type returned by `match.fns.none`
 * @param fns Define functions to execute
 * @param fns.some Function to execute if the option is a `Some<T>`
 * @param fns.none Function to execute if the option is a `None`
 * @returns Either a `RS` type when option is `Some<T>` or a `RN` type if option is `None`
 * @example
 * const option: Option.Option<number> = Option.some(5);
 * const squareOrZero = Option.match({
 *   some: (n) => n * n,
 *   none: 10
 * })
 *
 * const result = squareOrZero(option) // 25
 */
function match<T, RS, RN = RS>(fns: { some: (value: T) => RS; none: RN }) {
  return function matchInternal(self: Option.Option<T>): RS | RN {
    if (isNone(self)) {
      return fns.none;
    }
    return fns.some(self.value);
  };
}

/**
 * Execute the callback function if given option is of type `Some`, else return the option
 * (that is a `None` option).
 * @typeParam T Value type that is contained into given `Option`
 * @typeParam RS Value type returned after the callback has been executed
 * @param fnWhenSome The callback to execute
 * @example Option with type `Some<number>`
 * ```ts
 * const option = Option.some(5);
 *
 * const square = Option.map((n: number) => n * n);
 * const result = square(option) // Option.some(25)
 * ```
 *
 * @example Option with type `None`
 * ```ts
 * const option: Option.Option<number> = Option.none;
 *
 * const square = Option.map((n: number) => n * n);
 * const result = square(option) // Option.none
 * ```
 */
function map<T, RS>(fnWhenSome: (value: T) => RS) {
  return function mapInternal(self: Option.Option<T>): Option.Option<RS> {
    if (isNone(self)) {
      return self;
    }
    return some(fnWhenSome(self.value));
  };
}

/**
 * Execute the callback function if given option is of type `Some`, else return the default option.
 * The result of a `Option.mapOrPipe` should never be a `None`.
 *
 * The difference between {@link mapOr Option.mapOr} and {@link mapOrPipe Option.mapOrPipe}
 * is that the definition of {@link mapOr Option.mapOr} is `(option, fnWhenSome, defaultValue) => Option.Option<RS>`
 * while {@link mapOrPipe Option.mapOrPipe} is `(fnWhenSome, defaultValue) => (option) => Option.Option<RS>`
 *
 * @typeParam T Value type that is contained into given `Option`
 * @typeParam RS Value type returned after the callback has been executed, or the default value.
 * @param fnWhenSome The callback to execute
 * @param defaultValue The value that is returned when given option is of type `None`
 * @example Option with type `Some<number>`
 * ```ts
 * const option = Option.some(5);
 *
 * const squareOrReturnZero = Option.mapOrPipe((n: number) => n * n, 0);
 * const result = squareOrReturnZero(option) // Option.some(25)
 * ```
 *
 * @example Option with type `None`
 * ```ts
 * const option: Option.Option<number> = Option.none;
 *
 * const squareOrReturnZero = Option.mapOrPipe((n: number) => n * n, 0);
 * const result = squareOrReturnZero(option) // Option.some(0)
 * ```
 */
function mapOr<T, RS>(fnWhenSome: (value: T) => RS, defaultValue: RS) {
  return (self: Option.Option<T>) => {
    if (isNone(self)) {
      return some(defaultValue);
    }
    return some(fnWhenSome(self.value));
  };
}

/**
 * This looks like {@link unwrap Option.unwrap} but it allows you to give a custom error message.
 *
 * Basically used to get a value from an `Option` and throws if it is a `None`.
 *
 * The difference between {@link expect Option.expect} and {@link expectPipe Option.expectPipe} is that
 * the first one signature is `(option: T, message: M) => T` and the latter is
 * `(message: M) => (option: T) => T`
 *
 * It is intended to be used into a `pipe` function.
 *
 * @see {@link expect Option.expect}
 * @see {@link unwrap Option.unwrap}
 *
 * @typeParam T Value type that is contained into given `Option`
 * @typeParam M Message `string` that will be thrown
 * @param message Message that will be thrown in case where the value is of type `None`
 * @example
 * ```ts
 * const maybeNumber = Option.some(5);
 * const number = Option.expectPipe("Oops")(maybeNumber); // 5
 * ```
 * @example
 * ```ts
 * const maybeNumber: Option.Option<number> = Option.none;
 * const number = Option.expectPipe("Oops")(maybeNumber); // throws an error
 * ```
 */
function expect<T, M extends string>(message: M) {
  return function expectInternal(self: Option.Option<T>): T {
    if (isNone(self)) {
      throw new Error(message);
    }

    return self.value;
  };
}

/**
 * Returns the contained `Some<T>` value or throws an error.
 *
 * Because this function may throw, its use is generally discouraged. Instead, prefer to
 * use {@link match pattern matching} and handle the `None` case explicitly, or call
 * {@link unwrapOr Option.unwrapOr}.
 * @typeParam T Value type that is contained into given `Option` and will be unwrapped
 * @param option The option to unwrap
 * @example
 * const x = Option.some("air");
 * assert.equal(Option.unwrap(x), "air");
 *
 * @example
 * const x: Option.Option<string> = Option.none;
 * assert.equal(Option.unwrap(x), "air"); // throws an error
 */
function unwrap<T>(option: Option.Option<T>): T {
  if (isNone(option)) {
    throw new Error("Tried to unwrap a `None` option.");
  }

  return option.value;
}

/**
 * Returns the contained `Some<T>` value or a provided default.
 *
 * @typeParam T Value type that is contained into given `Option` and will be unwrapped
 * @param defaultValue The value unwrapped when the option is `None`
 * @example
 * const valueOrBike = Option.unwrapOrPipe("bike");
 *
 * const x = Option.some("car");
 * assert.equal(valueOrBike(x), "car");
 *
 * @example
 * const valueOrBike = Option.unwrapOrPipe("bike");
 *
 * const x: Option.Option<string> = Option.none;
 * assert.equal(valueOrBike(x), "bike");
 */
function unwrapOr<T>(defaultValue: T) {
  return function unwrapOrInternal(self: Option.Option<T>): T {
    if (isNone(self)) {
      return defaultValue;
    }
    return self.value;
  };
}

/**
 * Create an `Option<T>` from a nullable value.
 * @typeParam T Value type that is contained into given `Option`
 * @param value The value that you want to create an `Option` from
 * @example Basic example with number value
 * ```ts
 * const maybeNumber: Option.Option<number> = Option.fromNullable(5);
 * ```
 * @example Basic example with null value
 * ```ts
 * const maybeNumber: Option.Option<number> = Option.fromNullable(null);
 * ```
 * @example More real-world-like use case
 * ```ts
 * function getRandomOrNull(): number | null {
 *   const value = Math.rand()
 *   if (value > 0.5) return value;
 *   return null;
 * }
 *
 * const maybeNumber = Option.fromNullable(getRandomOrNull());
 * ```
 */
function fromNullable<T>(value: T | null | undefined): Option.Option<T> {
  if (value === null || value === undefined) {
    return none;
  }
  return some(value);
}

/**
 * Transforms the `Option<T>` into a `Result<T, E>`, mapping `Option.some(v)` to `Result.ok(v)`
 * and `Option.None` to `Result.err(error)`.
 * @typeParam T Value type that is contained into given `Option` that will be passed to `Result<T, E>`.
 * @typeParam E Error type that will be passed to `Result<T, E>`.
 * @param error The error that will be given to `Result.err` in case where option is `None`.
 * @example
 * ```ts
 * const x = Option.some(5);
 *
 * const numberOrErrorResult = <T, E>(option: Option.Option<T>): Result<T, E> => Option.okOrPipe(option, new Error("Oops"));
 * const result = numberOrErrorResult(x); // Result<number, Error>
 * ```
 */
function okOr<T, E>(error: E) {
  return function okOrInternal(self: Option.Option<T>): Result.Result<T, E> {
    if (isNone(self)) {
      return Result.fail(error);
    }
    return Result.succeed(self.value);
  };
}

function or<T, U extends Option.Option<unknown>>(defaultValue: U) {
  return (option: Option.Option<T>) => {
    if (isNone(option)) {
      return defaultValue;
    }
    return option;
  };
}

/**
 * Transposes an {@link Option} of a {@linkcode Result} into a {@linkcode Result} of an {@link Option}.
 *
 * - {@linkcode None} will be mapped to {@linkcode Success Success<None>}.
 * - {@linkcode Some Some<Success>} will and {@linkcode Some Some<Error>} will be mapped to
 * {@linkcode Success Success<Some>} and {@linkcode Error}.
 *
 * @example
 * const x: Result.Result<Option.Option<number>, unknown> = Result.succeed(Option.some(5));
 * const y: Option.Option<Result.Result<number, unknown>> = Option.some(Result.succeed(5));
 *
 * assert.equal(x, Result.transpose(y));
 */
function transpose<T, E>(
  self: Option.Option<Result.Result<T, E>>
): Result.Result<Option.Option<T>, E> {
  return pipe(
    self,
    match({
      some: (value) => {
        return pipe(
          value,
          Result.match({
            Success: (v) => Result.succeed(Option.some(v)),
            Error: (error) => Result.fail(error),
          })
        );
      },
      none: Result.succeed(Option.none),
    })
  );
}

const tap =
  <T>(fn: (value: T) => unknown) =>
  (option: Option.Option<T>) => {
    if (isSome(option)) {
      fn(option.value);
    }

    return option;
  };

const toNullable = <T>(option: Option.Option<T>): T | null => {
  if (isSome(option)) {
    return option.value;
  }
  return null;
};

const flatten = <T>(option: Option.Option<Option.Option<T>>): Option.Option<T> => {
  if (isNone(option)) {
    return none;
  }
  return option.value;
};

const andThen =
  <T, U>(fn: (value: T) => Option.Option<U>) =>
  (option: Option.Option<T>) => {
    if (isNone(option)) {
      return none;
    }
    return fn(option.value);
  };

/**
 * Combines multiple Option values into a single Option containing a tuple of all values.
 * If any of the Options is None, the result is None.
 * If all Options are Some, the result is Some containing a tuple of all values.
 *
 * @example
 * ```ts
 * const result = Option.combine(Option.some(2), Option.some("hello"), Option.none);
 * // Result: Option.none
 *
 * const result2 = Option.combine(Option.some(2), Option.some("hello"));
 * // Result: Option.some([2, "hello"])
 * ```
 */
function combine<T1>(opt1: Option.Option<T1>): Option.Option<[T1]>;
function combine<T1, T2>(
  opt1: Option.Option<T1>,
  opt2: Option.Option<T2>
): Option.Option<[T1, T2]>;
function combine<T1, T2, T3>(
  opt1: Option.Option<T1>,
  opt2: Option.Option<T2>,
  opt3: Option.Option<T3>
): Option.Option<[T1, T2, T3]>;
function combine<T1, T2, T3, T4>(
  opt1: Option.Option<T1>,
  opt2: Option.Option<T2>,
  opt3: Option.Option<T3>,
  opt4: Option.Option<T4>
): Option.Option<[T1, T2, T3, T4]>;
function combine<T1, T2, T3, T4, T5>(
  opt1: Option.Option<T1>,
  opt2: Option.Option<T2>,
  opt3: Option.Option<T3>,
  opt4: Option.Option<T4>,
  opt5: Option.Option<T5>
): Option.Option<[T1, T2, T3, T4, T5]>;
// biome-ignore lint/suspicious/noExplicitAny: Already strongly typed
function combine(...options: Option.Option<any>[]): Option.Option<any[]> {
  // biome-ignore lint/suspicious/noExplicitAny: Already strongly typed
  const values: any[] = [];

  for (const option of options) {
    if (isNone(option)) {
      return none;
    }
    values.push(option.value);
  }

  return some(values);
}

export const Option = {
  andThen,
  combine,
  expect,
  flatten,
  fromNullable,
  toNullable,
  isNone,
  isSome,
  map,
  mapOr,
  match,
  none,
  okOr,
  or,
  some,
  transpose,
  unwrap,
  unwrapOr,
  tap,
};

export type ExtractSomeValue<T> = T extends Option.Some<infer U> ? U : never;
