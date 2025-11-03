/**
 * Error handling with the `Result` type.
 *
 * ## Introduction
 *
 * In some languages/libraries it's known as `left` and `right` where `left` represents an
 * error, and `right` represents a success.
 *
 * {@link Result `Result<T, E>`} is the type used for returning and propagating errors. It is a union with
 * the variants, {@link Success `Success<T>`}, representing success and containing a value, and {@link Error `Error<E>`},
 * representing error and containing an error value.
 *
 * ```ts
 * type Result<T, E> = Success<T> | Error<E>
 * ```
 *
 * Functions return {@link Result} whenever errors are expected and recoverable.
 *
 * A simple function returning {@link Result} might be defined and used like so:
 *
 * ```ts
 * enum Version { Version1, Version2 }
 *
 * function parseVersion(header: number[]): Result<Version, string> {
 *   switch (header[0]) {
 *     case undefined:
 *       return Result.fail("invalid header length");
 *     case 1:
 *       return Result.succeed(Version.Version1);
 *     case 2:
 *       return Result.succeed(Version.Version2);
 *     default:
 *       return Result.fail("invalid version");
 *   }
 * }
 *
 * const version = parseVersion([1, 2, 3, 4]);
 *
 * Result.match(version, {
 *   ok(v) {
 *     console.log(`working with version: ${v}`);
 *   },
 *   err(e) {
 *     console.log(`error parsing header: ${e}`);
 *   }
 * });
 * ```
 *
 * Pattern matching on {@link Result}s is clear and straightforward for simple cases, but {@link Result}
 * comes with some convenience methods that make working with it more succinct.
 *
 * ```ts
 * let goodResult: Result.Result<number, number> = Result.succeed(10);
 * let badResult: Result.Result<number, number> = Result.fail(10);
 *
 * // The `isSuccess` and `isFailure` functions do what they say.
 * assert.equal(Result.isSuccess(goodResult) && !Result.isFailure(goodResult), true);
 * assert.equal(Result.isFailure(badResult) && !Result.isSuccess(badResult), true);
 *
 * // `map` produces another {@link Result}.
 * goodResult = Result.map(goodResult, i => i + 1);
 * badResult = Result.map(badResult, i => i - 1);
 *
 * // etc...
 * ```
 *
 * ## Results must be used
 *
 * A common problem with using return values to indicate errors is that it is easy to ignore
 * the return value, thus failing to handle the error.
 *
 * ## Function overview
 * In addition to working with pattern matching, {@link Result} provides a wide variety of different
 * methods.
 *
 * ### Querying the variant
 *
 * The {@link isSuccess Result.isSuccess} and {@link isFailure Result.isFailure} methods return `true` if the
 * {@link Result} is {@link Success} or {@link Error}, respectively.
 *
 * ### Extracting contained values
 *
 * These functions extract the contained value in a {@link Result `Result<T, E>`} when it is the {@link Success} variant.
 * If the {@link Result} is {@link Error}:
 *
 * - {@link expect} throws with a provided message
 * - {@link unwrap} throws with a generic message
 * - {@link unwrapOr} returns the provided default value
 * - {@link unwrapOrElse} returns the result of evaluating the provided function
 *
 * These functions extract the contained value in a {@link Result `Result<T, E>`} when it
 * is the {@link Error} variant. If the {@link Result} is {@link Success}:
 *
 * - {@link expectError} throws with a provided custom message
 * - {@link unwrapError} throws with a generic message
 *
 * ### Transforming contained values
 *
 * These functions transform {@link Result} to {@link Option}:
 *
 * - {@link fail} transforms {@link Result `Result<T, E>`} into `Option<E>`, mapping `Error<E>` to `Some<E>` and `Success<T>` to `None`
 * - {@link succeed} transforms {@link Result `Result<T, E>`} into `Option<T>`, mapping `Success<T>` to `Some<T>` and `Error<E>` to `None`
 *
 * This function transforms the contained value of the {@link Success} variant:
 *
 * - {@link map} transforms {@link Result `Result<T, E>`} into {@link Result `Result<U, E>`}
 * by applying the provided function to the contained value of {@link Success} and leaving
 * {@link Error} values unchanged
 *
 * This function transforms the contained value of the {@link Error} variant:
 *
 * - {@link mapError} transforms {@link Result `Result<T, E>`} into {@link Result `Result<T, F>`}
 * by applying the provided function to the contained value of {@link Error} and leaving
 * {@link Success} values unchanged.
 *
 * These functions transform a {@link Result `Result<T, E>`} into a value of a possibly
 * different type `U`:
 *
 * - {@link mapOr} applies the provided function to the contained value of {@link Success},
 * or returns the provided default value if the {@link Result} is {@link Error}
 * - {@link mapOrElse} applies the provided function to the contained value of {@link Success},
 * or applies the provided default fallback function to the contained value of {@link Error}
 *
 * ### Boolean operators
 *
 * These functions treat the {@link Result} as a boolean value, where {@link Success} acts like
 * `true` and {@link Error} acts like `false`. These are two categories of these functions:
 * ones that take a {@link Result} as input, and ones that take a function as input
 * (to be lazily evaluated).
 *
 * The {@link and} and {@link or} functions take another {@link Result} as input, and produce
 * a {@link Result} as output. The {@link and} function can product a {@link Result `Result<U, E>`}
 * value having a different inner type `U` than {@link Result `Result<T, E>`}.
 * The {@link or} function can product a {@link Result `Result<T, F>`}
 * value having a different error type `F` than {@link Result `Result<T, E>`}.
 *
 * | function    | self                         | input                        | output                       |
 * |-------------|------------------------------|------------------------------|------------------------------|
 * | {@link and} | {@link Error `Error<E>`}     | (ignored)                    | {@link Error `Error<E>`}     |
 * | {@link and} | {@link Success `Success<X>`} | {@link Error `Error<D>`}     | {@link Error `Error<D>`}     |
 * | {@link and} | {@link Success `Success<X>`} | {@link Success `Success<Y>`} | {@link Success `Success<Y>`} |
 * | {@link or}  | {@link Error `Error<E>`}     | {@link Error `Error<D>`}     | {@link Error `Error<D>`}     |
 * | {@link or}  | {@link Error `Error<E>`}     | {@link Success `Success<Y>`} | {@link Success `Success<Y>`} |
 * | {@link or}  | {@link Success `Success<X>`} | (ignored)                    | {@link Success `Success<X>`} |
 *
 * The {@link andThen} and {@link orElse} functions take a function as input, and only
 * evaluate the function when they need to produce a new value.
 * The {@link andThen} function can produce a {@link Result `Result<U, E>`} value having a
 * different inner type `U` than {@link Result `Result<T, E>`}.
 * The {@link orElse} function can produce a {@link Result `Result<T, F>`} value having a
 * different error type `F` than {@link Result `Result<T, E>`}.
 *
 * | function        | self                         | function input | function result              |
 * |-----------------|------------------------------|----------------|------------------------------|
 * | {@link andThen} | {@link Error `Error<E>`}     | (not provided) | (not evaluated)              |
 * | {@link andThen} | {@link Success `Success<X>`} | x              | {@link Error `Error<D>`}     |
 * | {@link andThen} | {@link Success `Success<X>`} | x              | {@link Success `Success<Y>`} |
 * | {@link orElse}  | {@link Error `Error<E>`}     | e              | {@link Error `Error<D>`}     |
 * | {@link orElse}  | {@link Error `Error<E>`}     | e              | {@link Success `Success<Y>`} |
 * | {@link orElse}  | {@link Success `Success<X>`} | (not provided) | (not evaluated)              |
 *
 * @see [Result - Rust](https://doc.rust-lang.org/std/result/) Most of the functions here
 * are heavily inspired from Rust
 *
 * @packageDocumentation
 */
/** biome-ignore-all lint/suspicious/noExplicitAny: This is a utility type, it's OK */

import { Option } from "@/libs/std/Option.ts";

export namespace Result {
  /**
   * Contains the success value
   */
  export interface Success<T> {
    _tag: "Success";
    value: T;
  }

  /**
   * Contains the error value
   */
  export interface Error<E> {
    _tag: "Error";
    error: E;
  }

  /**
   * @typeParam T The type of the contained success value
   * @typeParam E The type of the contained error value
   *
   * @example
   * const x: Result.Result<number, string> = Result.succeed(5);
   * const y: Result.Result<number, string> = Result.fail("an error");
   */
  export type Result<T, E> = Success<T> | Error<E>;
}

/**
 * Create an {@link Success} result.
 *
 * Because this can not know what could be an error value, you have to type the variable
 * containing a {@link Result} created with this function.
 *
 * @typeParam T The contained success type
 *
 * @param value The success value that will be contained in the {@link Result}.
 *
 * @example
 * const mayBeAProblem = Result.succeed(3); // Result<number, never>
 * const better: Result<number, string> = Result.succeed(3); // Result<number, string>
 */
function succeed<T>(value: T): Result.Result<T, never> {
  return {
    _tag: "Success",
    value: value,
  };
}

/**
 * Create an {@link Error} result.
 *
 * Because this can not know what could be a success value, you have to type the variable
 * containing a {@link Result} created with this function.
 *
 * @typeParam E The contained error type
 *
 * @param error The error that will be contained in the {@link Result}.
 *
 * @example
 * const mayBeAProblem = Result.fail("oh no"); // Result<never, string>
 * const better: Result<number, string> = Result.fail("oh no"); // Result<number, string>
 */
function fail<E>(error: E): Result.Result<never, E> {
  return {
    _tag: "Error",
    error: error,
  };
}

/**
 * Returns `true` if the result is {@link Success}.
 *
 * This is a type guard, see examples below.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param result The result to apply `isSuccess` against.
 *
 * @example
 * const x: Result<number, string> = ok(-3);
 * assert.equal(isSuccess(x), true);
 *
 * const x: Result<number, string> = err("Some error message");
 * assert.equal(isSuccess(x), false);
 *
 * @example As a type guard
 * ```ts
 * declare const x: Result<number, string>;
 *
 * if (Result.isSuccess(x)) {
 *   x // Success<number>
 * } else {
 *   x // Error<string>
 * }
 * ```
 */
function isSuccess<T, E>(result: Result.Result<T, E>): result is Result.Success<T> {
  return result._tag === "Success";
}

/**
 * Returns `true` if the result is `Error`.
 *
 * This is a type guard, see examples below.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param result The result to apply `isFailure` against.
 *
 * @example
 * const x: Result<number, string> = ok(-3);
 * assert.equal(isFailure(x), false);
 *
 * const x: Result<number, string> = err("Some error message");
 * assert.equal(isFailure(x), true);
 *
 * @example As a type guard
 * ```ts
 * declare const x: Result<number, string>;
 *
 * if (Result.isFailure(x)) {
 *   x // Error<string>
 * } else {
 *   x // Success<number>
 * }
 * ```
 */
function isFailure<T, E>(result: Result.Result<T, E>): result is Result.Error<E> {
  return result._tag === "Error";
}

/**
 * Apply a pattern matching against a {@link Result}
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam RT The callback success value type
 * @typeParam RE The callback error value type
 *
 * @param fns The functions to apply
 * @param fns.Success Function to call when result is {@link Success `Success<T>`}
 * @param fns.Error Function to call when result is {@link Error `Error<E>`}
 *
 * @example
 * const x: Result<number, string> = Result.succeed(2);
 * const y: Result<number, string> = Result.fail("oh no");
 *
 * const doubleOrZero = Result.matchPipe({
 *   Success: (v) => v * 2,
 *   Error: () => 0,
 * });
 *
 * const resultX = doubleOrZero(x); // 4
 * const resultY = doubleOrZero(y); // 0
 */
function match<T, E, RT = T, RE = E>(fns: {
  Success: (value: T) => RT;
  Error: (error: E) => RE;
}) {
  return function matchInternal(self: Result.Result<T, E>) {
    if (isSuccess(self)) {
      return fns.Success(self.value);
    }
    return fns.Error(self.error);
  };
}

/**
 * Maps a `Result<T, E>` to `Result<U, E>`
 * by applying a function to a contained `Success` value,
 * leaving an `Error` value untouched.
 *
 * This function can be used to compose the results of two functions.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam U The next success value type
 *
 * @example
 * ```ts
 * const squareFn = (n: number) => n * n;
 * const square = mapPipe(squareFn);
 *
 * const x: Result<number, string> = Result.succeed(5);
 * assert.equal(square(x), 25);
 * ```
 */
function mapAsync<T, E, U>(fnWhenSuccess: (value: T) => Promise<U>) {
  return async function mapInternal(
    self: Result.Result<T, E>
  ): Promise<Result.Result<U, E>> {
    if (isFailure(self)) {
      return Promise.resolve(self);
    }
    return succeed(await fnWhenSuccess(self.value));
  };
}

/**
 * Maps a `Result<T, E>` to `Result<U, E>` by applying a function to a contained `Success` value,
 * leaving an `Error` value untouched.
 *
 * This function can be used to compose the results of two functions.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam U The next success value type
 *
 * @example
 * ```ts
 * const squareFn = (n: number) => n * n;
 * const square = mapPipe(squareFn);
 *
 * const x: Result<number, string> = Result.succeed(5);
 * assert.equal(square(x), 25);
 * ```
 */
function map<T, E, U>(fnWhenSuccess: (value: T) => U) {
  return function mapInternal(self: Result.Result<T, E>): Result.Result<U, E> {
    if (isFailure(self)) {
      return self;
    }
    return succeed(fnWhenSuccess(self.value));
  };
}

/**
 * Returns the provided default if {@link Error}, or applies a function to the contained value.
 *
 * Arguments passed to {@link mapOr} are eagerly evaluated; if you are passing the result
 * of a function call, it is recommended to use {@link mapOrElse}, which is lazily evaluated.
 *
 * @typeParam T The type of contained success value
 * @typeParam E The type of contained error value
 *
 * @param defaultWhenErr The default value if result is {@link Error}
 * @param fnWhenSuccess The function to call if result is {@link Success}
 *
 * @example
 * const x: Result<string, string> = Result.succeed("foo");
 * assert.equal(Result.mapOr(x, 42, v => v.length), 3);
 *
 * const x: Result<string, string> = Result.fail("bar");
 * assert.equal(Result.mapOr(x, 42, v => v.length), 42);
 */
function mapOr<T, E>(defaultWhenErr: T, fnWhenSuccess: (value: T) => T) {
  return (result: Result.Result<T, E>): T => {
    if (isFailure(result)) {
      return defaultWhenErr;
    }
    return fnWhenSuccess(result.value);
  };
}

/**
 * Maps a {@link Result `Result<T, E>`} to `U` by applying fallback function `default` to
 * a contained {@link Error} value, or function `fnWhenSuccess` to a contained {@link Success} value.
 *
 * This function can be used to unpack a successful result while handling an error.
 *
 * @typeParam T The type of contained success value
 * @typeParam E The type of contained error value
 *
 * @param fnWhenErr The callback if result is {@link Error}
 * @param fnWhenSuccess The function to call if result is {@link Success}
 *
 * @example
 * const k = 21;
 *
 * const x: Result<string, string> = Result.succeed("foo");
 * assert.equal(
 *   Result.mapOrElse(
 *     (error) => k * 2,
 *     (value) => value.length,
 *   )(x),
 *   3
 * )
 *
 * const y: Result<string, string> = Result.Error("bar");
 * assert.equal(
 *   Result.mapOrElse(
 *     y,
 *     (error) => k * 2,
 *     (value) => value.length,
 *   ),
 *   42
 * )
 */
function mapOrElse<T, E>(fnWhenErr: (error: E) => T, fnWhenSuccess: (value: T) => T) {
  return function mapOrElseInternal(result: Result.Result<T, E>) {
    if (isFailure(result)) {
      return fnWhenErr(result.error);
    }
    return fnWhenSuccess(result.value);
  };
}

/**
 * Maps a `Result<T, E>` to `Result<T, F>` by applying a function to a contained `Error` value,
 * leaving an `Success` value untouched.
 *
 * This function can be used to compose the results of two functions.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam F The next error value type
 *
 * @example
 * ```ts
 * const stringify = (x: number) => `error code: ${x}`;
 * const stringifyError = (x: Result<unknown, number> => Result.mapErrorPipe(stringify);
 *
 * const x: Result<number, number> = Result.succeed(2);
 * assert.equal(stringifyError(x), Result.succeed(2));
 *
 * const x: Result<number, number> = Result.fail(13);
 * assert.equal(stringifyError(x), Result.fail("error code: 13"));
 * ```
 */
function mapError<T, E, F>(fnWhenErr: (error: E) => F) {
  return function mapErrorInternal(self: Result.Result<T, E>) {
    if (isSuccess(self)) {
      return self;
    }
    return fail(fnWhenErr(self.error));
  };
}

/**
 * Converts from {@link Result `Result<Result<T, E>, E>`} to {@link Result `Result<T, E>`}
 *
 * @typeParam T The success' {@link Result} value type
 * @typeParam EA The error value type
 * @typeParam EB The success' {@link Result} error type
 *
 * @param self The result to apply `flatten` against.
 *
 * @example
 * const x: Result<Result<string, number>, number> = ok(ok("hello"));
 * assert.equal(ok("hello"), flatten(x));
 */
function flatten<T, EA, EB>(
  self: Result.Result<Result.Result<T, EB>, EA>
): Result.Result<T, EA | EB> {
  if (isFailure(self)) {
    return self;
  }
  if (isFailure(unwrap(self))) {
    return unwrap(self);
  }
  return unwrap(self);
}

/**
 * Returns the contained {@link Success} value.
 *
 * Because this function may panic, its use is generally discouraged. Instead, prefer to use
 * {@link match pattern matching} and handle the {@link Error} case explicitly, or call
 * {@link unwrapOr} or {@link unwrapOrElse}.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam M The message
 *
 * @param msg The message thrown
 *
 * @example
 * const x: Result.Result<number, string> = Result.fail("emergency failure");
 * Result.expect(x, "Testing expect"); // throws with `Testing expect` message.
 *
 * @throws Error Throws if the value is an {@link Error}, with a provided message
 */
function expect<T, E, M extends string>(msg: M) {
  return function expectInternal(self: Result.Result<T, E>): T {
    if (isFailure(self)) {
      throw new Error(msg);
    }

    return self.value;
  };
}

/**
 * Returns the contained {@link Error} value
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam M The message
 *
 * @param msg The message thrown
 *
 * @example
 * const x: Result.Result<number, string> = Result.fail("emergency failure");
 * Result.expectError(x, "Testing expect"); // "emergency failure"
 *
 * @throws Error Throws if the value is an {@link Success}, with a provided message
 */
function expectError<T, E, M extends string>(msg: M) {
  return function expectErrorInternal(self: Result.Result<T, E>): E {
    if (isSuccess(self)) {
      throw new Error(msg);
    }

    return self.error;
  };
}

/**
 * Returns the contained {@link Success} value.
 *
 * Because this function may throw, its use is generally discouraged. Instead, prefer to
 * use {@link match pattern matching} and handle the {@link Error} case explicitly, or call
 * {@link unwrapOr} or {@link unwrapOrElse}.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param result The result to apply `unwrap` against
 *
 * @example Basic usage
 * ```ts
 * const x = Result.succeed(2);
 * assert.equal(Result.unwrap(x), 2);
 * ```
 *
 * @example Throws
 * ```ts
 * const x = Result.fail("emergency failure");
 * assert.equal(Result.unwrap(x), 2); // throws
 * ```
 *
 * @throws Error Throws if the value is an {@link Error}, with a generic error message.
 */
function unwrap<T, E>(result: Result.Result<T, E>): T {
  if (isFailure(result)) {
    throw new Error("Tried to unwrap an `Error` result.");
  }

  return result.value;
}

/**
 * Returns the contained {@link Success} value or a provided default.
 *
 * Arguments passed to `unwrapOr` are eagerly evaluated; if you are passing the result of
 * a function call, it is recommended to use {@link unwrapOrElse}, which is lazily evaluated.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param defaultValue The returned value if result is `Error`
 *
 * @example
 * const default = 2;
 * const valueOrTwo = Result.unwrapOrPipe(2);
 *
 * const x = Result.succeed(9);
 * assert.equal(valueOrTwo(x), 9);
 *
 * const y = Result.fail("error");
 * assert.equal(valueOrTwo(y), 2);
 */
function unwrapOr<T>(defaultValue: T) {
  return function unwrapOrInternal<E>(self: Result.Result<T, E>): T {
    if (isFailure(self)) {
      return defaultValue;
    }
    return self.value;
  };
}

/**
 * Returns the contained {@link Success} value or computes it from a closure.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param fn The callback value to execute if result is `Error`
 *
 * @example
 * const valueOrDoSomething = Result.unwrapOrElsePipe(() => 2);
 *
 * const x = Result.succeed(9);
 * assert.equal(valueOrDoSomething(x), 9);
 *
 * const y = Result.fail("error");
 * assert.equal(valueOrDoSomething(y), 2);
 */
function unwrapOrElse<T, E>(fn: (error: E) => T) {
  return function unwrapOrElseInternal(self: Result.Result<T, E>): T {
    if (isFailure(self)) {
      return fn(self.error);
    }
    return self.value;
  };
}

/**
 * Returns the contained {@link Error} value
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param self The result to apply `unwrapError` against
 *
 * @example
 * const x: Result.Result<number, string> = Result.fail("emergency failure");
 * Result.unwrapError(x, "Testing expect"); // emergency failure
 *
 * @throws Error Throws if the value is an {@link Success}, with a generic message
 */
function unwrapError<T, E>(self: Result.Result<T, E>): E {
  if (isSuccess(self)) {
    throw new Error("Tried to unwrapError a `Success` result.");
  }

  return self.error;
}

type ExtractSuccessValues<T extends Result.Result<any, any>[]> = {
  [K in keyof T]: T[K] extends Result.Result<infer U, any> ? U : never;
};

type ExtractErrValues<T extends Result.Result<any, any>[]> = {
  [K in keyof T]: T[K] extends Result.Result<any, infer E> ? E : never;
}[number];

/**
 * Combine multiple {@link Result}s into a single {@link Result} containing an array of
 * values or an error if any {@link Result} is an {@link Error}.
 *
 * @typeParam T A list of {@link Result}s
 *
 * @example
 * const result1 = Result.succeed(1);
 * const result2 = Result.succeed(2);
 * const result3 = Result.fail("Error 1");
 * const combined = Result.combine(result1, result2, result3);
 * // combined will be: Result.fail("Error 1")
 *
 * @param results - A list of {@link Result `Result<T, E>`}
 * @returns A single {@link Result} containing an array of values if all are {@link Success},
 * or an error if any are {@link Error}
 */

function combine<T extends Result.Result<any, any>[]>(
  ...results: T
): Result.Result<ExtractSuccessValues<T>, ExtractErrValues<T>> {
  const values: ExtractSuccessValues<T> = [] as unknown as ExtractSuccessValues<T>;

  for (const result of results) {
    if (isSuccess(result)) {
      values.push(result.value);
    } else {
      return result;
    }
  }

  return succeed(values);
}

function combineArray<T extends Result.Result<any, any>[]>(results: T) {
  return combine(...results);
}

/**
 * Execute a callback and ignore its result. This means that the value returned by the
 * previous computation will still be available for the next computation.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param fn The callback to call
 *
 * @example
 * const x = Result.succeed(5);
 * const y = Result.fail("oh no");
 * const log = Result.tapPipe(v => console.log(v));
 *
 * const resultX = log(x); // Success<number>, calls console.log
 * const resultY = log(y); // Error<string>, but don't execute console.log
 */
function tap<T, E>(fn: (value: T) => unknown) {
  return function tapInternal(self: Result.Result<T, E>): Result.Result<T, E> {
    if (isFailure(self)) {
      return self;
    }
    fn(unwrap(self));
    return self;
  };
}

/**
 * Execute a callback and ignore its result. This means that the value returned by the
 * previous computation will still be available for the next computation.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param fn The callback to call
 *
 * @example
 * const x = Result.succeed(5);
 * const y = Result.fail("oh no");
 * const log = Result.tapErrorPipe(v => console.log(v));
 *
 * const resultX = log(x); // Success<number>, but don't call console.log
 * const resultY = log(y); // Error<string>, calls console.log
 */
function tapError<T, E>(fn: (value: E) => unknown) {
  return function tapErrorInternal(self: Result.Result<T, E>): Result.Result<T, E> {
    if (isSuccess(self)) {
      return self;
    }
    fn(unwrapError(self));
    return self;
  };
}

/**
 * Returns `defaultValue` if the result is {@link Error}, otherwise returns the {@link Success}
 * value of `result`.
 *
 * Arguments passed to {@link or} are eagerly evaluated; if you are passing the result of
 * a function call, it is recommended to use {@link orElse}, which is lazily evaluated.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param defaultValue The value returned if result is {@link Error}
 *
 * @example
 * const x: Result<number, string> = Result.succeed(2);
 * const y: Result<number, string> = Result.fail("late error");
 * assert.equal(Result.or(y)(x), Result.succeed(2));
 *
 * const x: Result<number, string> = Result.fail("early error);
 * const y: Result<number, string> = Result.succeed(2);
 * assert.equal(Result.or(y)(x), Result.succeed(2));
 *
 * const x: Result<number, string> = Result.fail("not a 2);
 * const y: Result<number, string> = Result.fail("late error");
 * assert.equal(Result.or(y)(x), Result.fail("late error"));
 *
 * const x: Result<number, string> = Result.succeed(2);
 * const y: Result<number, string> = Result.succeed(100);
 * assert.equal(Result.or(y)(x), Result.succeed(2));
 */
function or<T, E>(defaultValue: T) {
  return function orInternal(self: Result.Result<T, E>): Result.Result<T, never> {
    if (isSuccess(self)) {
      return self;
    }
    return succeed(defaultValue);
  };
}

/**
 * Returns `res` if the result is {@link Success}, otherwise returns the {@link Error} value of `self`.
 *
 * Arguments passed to `and` are eagerly evaluated; if you are passing tge result of a
 * function call, it is recommended to use {@link andThen}, which is lazily evaluated.
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam U The second (`res`) success value type
 * @param other The result to return if `self` is a success.
 * @example
 * const x: Result.Result<number, string> = Result.succeed(2);
 * const y: Result.Result<string, string> = Result.fail("late error");
 * assert.equal(Result.and(y)(x), Result.fail("late error"));
 *
 * @example
 * const x: Result.Result<number, string> = Result.fail("early error");
 * const y: Result.Result<string, string> = Result.succeed("foo");
 * assert.equal(Result.and(y)(x), Result.fail("early error"));
 *
 * @example
 * const x: Result.Result<number, string> = Result.fail("not a 2");
 * const y: Result.Result<string, string> = Result.fail("late error");
 * assert.equal(Result.and(y)(x), Result.fail("not a 2"));
 *
 * @example
 * const x: Result.Result<number, string> = Result.succeed(2);
 * const y: Result.Result<string, string> = Result.succeed("different result type");
 * assert.equal(Result.and(y)(x), Result.succeed("different result type"));
 *
 * @see {@link andThen} to give a function lazily evaluated
 */
function and<T, E, U>(other: Result.Result<U, E>) {
  return function andInternal(self: Result.Result<T, E>): Result.Result<U, E> {
    if (isFailure(self)) {
      return self;
    }
    return other;
  };
}

/**
 * Converts from {@link Result `Result<T, E>`} to {@link Option `Option<T>`}.
 *
 * It discards the error, if any.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 *
 * @param self The self to apply `toOption` against
 *
 * @example
 * const x: Result<number, string> = Result.succeed(2);
 * assert.equal(Result.toOption(x), Option.some(2));
 *
 * const y: Result<number, string> = Result.fail("Nothing here");
 * assert.equal(Result.toOption(y), Option.none);
 */
function toOption<T, E>(self: Result.Result<T, E>): Option.Option<T> {
  return match({
    Success: Option.some,
    Error: () => Option.none,
  })(self);
}

/**
 * Calls `op` if the result is {@link Success}, otherwise returns the {@link Error} value of `self`.
 *
 * This function can be used for control flow based on {@link Result} values.
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam U The `op` result success value type
 * @param op The function to call if `self` is a {@link Success} value
 * @example
 * function sqThenToString(n: number): Result<string, string> {
 *   return (n * n).toString();
 * }
 *
 * function sqThenToStringResult(n: Result.Result<number, unknown>) {
 *   return Result.andThen(sqThenToString);
 * }
 *
 * assert.equal(sqThenToStringResult(Result.succeed(2)), Result.succeed("4"));
 * assert.equal(sqThenToStringResult(Result.fail("not a number")), Result.fail("not a number"));
 */
function andThen<T, E, U, F>(
  op: (value: T) => Result.Result<U, F>
): (self: Result.Result<T, E>) => Result.Result<U, E | F>;
function andThen<T, E, U, F>(
  op: (value: T) => Promise<Result.Result<U, F>>
): (self: Result.Result<T, E>) => Promise<Result.Result<U, E | F>>;
function andThen<T, E, U, F>(
  op: (value: T) => Result.Result<U, F> | Promise<Result.Result<U, F>>
) {
  return function andThenPromiseInternal(
    self: Result.Result<T, E>
  ): Result.Result<U, E | F> | Promise<Result.Result<U, E | F>> {
    if (isFailure(self)) {
      return self;
    }

    return op(self.value);
  };
}

/**
 * Calls `fn` if the result is {@link Error}, otherwise returns the {@link Success} value of `result`.
 *
 * This function can be used for control flow based of result values.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam F The callback `fn` error value type
 *
 * @param fn The callback to call if result is {@link Error}
 *
 * @example
 * const sq(x: number): Result<number, number> => Result.succeed(x * x);
 * const reject(x: number): Result<number, number> => Result.fail(x);
 *
 * assert.equal(Result.orElse(sq)(Result.succeed(2)), Result.succeed(2));
 * assert.equal(Result.orElse(sq)(Result.fail(2)), Result.succeed(4));
 */
function orElse<T, E, F>(fn: (error: E) => Result.Result<T, F>) {
  return function orElseInternal(self: Result.Result<T, E>): Result.Result<T, F> {
    if (isSuccess(self)) {
      return self;
    }
    return fn(self.error);
  };
}

/**
 * If your program errors are all tagged with a `_tag` field that acts as a discriminator
 * you can use the `Result.catchTag` function to catch and handle specific errors with
 * precision.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam K The `_tag` value
 * @typeParam E1 The error type returned after calling `catchTag`
 * @typeParam T1 The success type returned after calling `catchTag`
 *
 * @param tag The tag that is caught
 * @param fn The function that should return an `Success`
 *
 * @example
 * declare const result: Result.Result<number, HttpError>;
 *
 * const recovered = Result.catchTag(
 *   result,
 *   "HttpError",
 *   (_HttpError) => Result.succeed(10) // `Result<number, never>`
 *
 * @example Catching multiple errors
 * ```ts
 * declare const result: Result.Result<number, HttpError | ValidationError>;
 *
 * const recovered1 = Result.catchTag("HttpError", (_HttpError) => Result.succeed(0))(result); // Result<number, ValidationError>;
 * const recovered = Result.catchTag("ValidationError", (_HttpError) => Result.succeed(0))(result); // Result<number, never>;
 * ```
 */
function catchTag<T, E extends { _tag: string }, K extends E["_tag"], T1>(
  tag: K,
  fn: (error: Extract<E, { _tag: K }>) => Result.Result<T1, any>
) {
  return function catchTagInternal(
    self: Result.Result<T, E>
  ): Result.Result<T | T1, Exclude<E, { _tag: K }>> {
    if (isSuccess(self)) {
      return self;
    }

    if (_getIsTagged(self.error, tag)) {
      return fn(self.error);
    }

    return fail(self.error as Exclude<E, { _tag: K }>);
  };
}

/**
 * Instead of using the {@link catchTag `Result.catchTag`} function multiple times to handle
 * individual error types, we have a more convenient option called `Result.catchTags`.
 * With `Result.catchTags`, we can handle multiple errors in a single block of code.
 *
 * @typeParam T The success value type
 * @typeParam E The error value type
 * @typeParam Cases The errors that you want to catch
 *
 * @param cases An object with key as literal tag, and values are functions with one argument
 * that is the typed error, where you may return a {@link Success} value.
 *
 * @example
 * declare const result: Result.Result<number, HttpError | ValidationError>;
 *
 * const recovered = Result.catchTags(result, {
 *   HttpError: (_HttpError) => Result.succeed(0),
 *   ValidationError: (_ValidationError) => Result.succeed(1),
 * }); // Result<number, never>
 */
function catchTags<
  E,
  T,
  Cases extends E extends { _tag: string }
    ? {
        [K in E["_tag"]]+?: (error: Extract<E, { _tag: K }>) => Result.Result<any, any>;
      }
    : Record<string, unknown>,
>(cases: Cases) {
  return function catchTagsInternal(self: Result.Result<T, E>): Result.Result<
    | T
    | {
        [K in keyof Cases]: Cases[K] extends (
          ...args: any[]
        ) => Result.Result<infer A, any>
          ? A
          : never;
      }[keyof Cases],
    | Exclude<E, { _tag: keyof Cases }>
    | {
        [K in keyof Cases]: Cases[K] extends (
          ...args: any[]
        ) => Result.Result<any, infer E>
          ? E
          : never;
      }[keyof Cases]
  > {
    let keys: string[];
    if (isSuccess(self)) {
      return self;
    }
    function predicate(e: unknown): e is { readonly _tag: string } {
      keys ??= Object.keys(cases);
      return (
        typeof e === "object" &&
        e !== null &&
        "_tag" in e &&
        typeof e._tag === "string" &&
        keys.includes(e._tag)
      );
    }

    if (predicate(self.error)) {
      return (cases as any)[self.error._tag](self);
    }

    return self as any;
  };
}

function catchAll<T, E, U>(other: Result.Result<U, never>) {
  return function catchAllInternal(
    self: Result.Result<T, E>
  ): Result.Result<T | U, never> {
    if (isSuccess(self)) {
      return self;
    }
    return other;
  };
}

function _getIsTagged<E, K extends string>(
  self: unknown,
  tag: K
): self is Extract<E, { _tag: K }> {
  return typeof self === "object" && self !== null && "_tag" in self && self._tag === tag;
}

/**
 * Tries to execute a function, catching any errors as an `Err`.
 * @template T - The type of the value in the `Ok`.
 * @param f - The function to execute.
 * @returns A `Result` with `Ok` if the function succeeds, or `Err` if it throws an error.
 */
function tryCatch<T>(f: () => T): Result.Result<T, Error> {
  try {
    return succeed(f());
  } catch (error) {
    return fail(error instanceof Error ? error : new Error(String(error)));
  }
}

/**
 * Converts a nullable value to a `Result`, returning `Err` if the value is `null` or `undefined`.
 * @template T - The type of the value.
 * @template E - The type of the error in the `Err`.
 * @param value - The value to check.
 * @param error - The error to return if the value is `null` or `undefined`.
 * @returns A `Result` with `Ok` if the value is not `null` or `undefined`, otherwise `Err`.
 */
function fromNullable<T, E>(value: T | null | undefined, error: E): Result.Result<T, E> {
  if (value === null || value === undefined) {
    return fail(error);
  }

  return succeed(value);
}

/**
 * Converts a value to a `Result` based on a predicate, returning `Err` if the predicate fails.
 * @template T - The type of the value.
 * @template E - The type of the error in the `Err`.
 * @param predicate - The predicate to test the value.
 * @param error - The error to return if the predicate fails.
 * @returns A function that takes a value and returns a `Result`.
 */
const fromPredicate =
  <T, E>(predicate: (t: T) => boolean, error: E) =>
  (value: T): Result.Result<T, E> =>
    predicate(value) ? succeed(value) : fail(error);

/**
 * Converts a `Promise` to a `Result`,
 * wrapping the resolved value in `Ok` and any error in `Err`.
 * @template T - The type of the value inside the `Ok`.
 * @param promise - The promise to handle.
 * @returns A `Promise` that resolves to a `Result`.
 */
const fromPromise = <T>(promise: Promise<T>): Promise<Result.Result<T, unknown>> =>
  promise.then(succeed).catch((error: unknown) => fail(error));

/**
 * Converts a `Promise` to a `Result`, using an error transformer for any errors.
 * @template T - The type of the value inside the `Ok`.
 * @template E - The type of the transformed error inside the `Err`.
 * @param promise - The promise to handle.
 * @param errorTransformer - The function to transform the error.
 * @returns A `Promise` that resolves to a `Result`.
 */
const fromPromiseWith = <T, E>(
  promise: Promise<T>,
  errorTransformer: (error: unknown) => E
): Promise<Result.Result<T, E>> =>
  promise
    .then((value): Result.Result<T, E> => succeed(value))
    .catch((error: unknown): Result.Result<T, E> => fail(errorTransformer(error)));

/**
 * Traverses an array, applying a function to each element and returning a `Result`.
 * @template T - The type of the value in the array.
 * @template U - The type of the value inside the resulting `Ok`.
 * @template E - The type of the error inside the `Err`.
 * @param f - The function to apply to each element.
 * @returns A `Result` with an array of transformed values or the first `Err`.
 */
const traverse =
  <T, U, E>(f: (t: T, index: number) => Result.Result<U, E>) =>
  (array: T[]): Result.Result<U[], E> =>
    combineArray(array.map(f));

/**
 * Traverses an array, applying a function to each element and returning a `Result`.
 * @template T - The type of the value in the array.
 * @template U - The type of the value inside the resulting `Ok`.
 * @template E - The type of the error inside the `Err`.
 * @param f - The function to apply to each element.
 * @returns A `Promise`
 * that resolves to a `Result` with an array of transformed values or the first `Err`.
 */
const traverseAsync =
  <T, U, E>(f: (t: T, index: number) => Promise<Result.Result<U, E>>) =>
  async (array: T[]): Promise<Result.Result<U[], E>> => {
    const promises = array.map((value, index) => f(value, index));
    const results = await Promise.all(promises);
    return combineArray(results);
  };

/**
 * Returns a {@linkcode Option `Option<T>`} from a {@linkcode Result `Result<T, E>`}
 * if the result is a {@linkcode Success `Success<T>`} and predicate returns `true`.
 * Otherwise, returns {@linkcode Option.none `Option.none`}.
 *
 * @template T - The type of the success value
 * @template E - The type of the error value
 *
 * @example
 * const positive = Result.succeed(10);
 * const negative = Result.succeed(-10);
 *
 * const isPositive = (value: number) => value > 0;
 *
 * const result = pipe(
 *   positive,
 *   Result.when(isPositive)
 * ) // Success<Some<number>>
 *
 * const result2 = pipe(
 *   negative,
 *   Result.when(isPositive)
 * ) // Success<None>
 */
const when =
  <T, E, B extends T>(f: ((value: T) => value is B) | ((value: T) => boolean)) =>
  (self: Result.Result<T, E>): Result.Result<Option.Option<B>, E> => {
    if (isFailure(self)) {
      return self;
    }
    return succeed(f(self.value) ? Option.some(self.value as B) : Option.none);
  };

export const Result = {
  andThen,
  catchAll,
  catchTags,
  combine,
  combineArray,
  fail,
  flatten,
  isFailure,
  isSuccess,
  mapError,
  mapOr,
  map,
  mapAsync,
  match,
  succeed,
  tapError,
  tap,
  unwrap,
  unwrapError,
  unwrapOr,
  mapOrElse,
  expect,
  expectError,
  unwrapOrElse,
  or,
  orElse,
  and,
  toOption,
  catchTag,
  tryCatch,
  fromNullable,
  fromPredicate,
  fromPromise,
  fromPromiseWith,
  traverse,
  traverseAsync,
  when,
};
