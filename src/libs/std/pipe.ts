export function pipe<A, B>(value: A, ab: (_: A) => B): B;
export function pipe<A, B, C>(value: A, ab: (_: A) => B, bc: (_: B) => C): C;
export function pipe<A, B, C, D>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D
): D;
export function pipe<A, B, C, D, E>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E
): E;
export function pipe<A, B, C, D, E, F>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F
): F;
export function pipe<A, B, C, D, E, F, G>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G
): G;
export function pipe<A, B, C, D, E, F, G, H>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H
): H;
export function pipe<A, B, C, D, E, F, G, H, I>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I
): I;
export function pipe<A, B, C, D, E, F, G, H, I, J>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J
): J;
export function pipe<A, B, C, D, E, F, G, H, I, J, K>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K
): K;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L
): L;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M
): M;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N
): N;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O
): O;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O,
  op: (_: O) => P
): P;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O,
  op: (_: O) => P,
  pq: (_: P) => Q
): Q;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O,
  op: (_: O) => P,
  pq: (_: P) => Q,
  qr: (_: Q) => R
): R;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O,
  op: (_: O) => P,
  pq: (_: P) => Q,
  qr: (_: Q) => R,
  rs: (_: R) => S
): S;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O,
  op: (_: O) => P,
  pq: (_: P) => Q,
  qr: (_: Q) => R,
  rs: (_: R) => S,
  st: (_: S) => T
): T;
export function pipe<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U>(
  value: A,
  ab: (_: A) => B,
  bc: (_: B) => C,
  cd: (_: C) => D,
  de: (_: D) => E,
  ef: (_: E) => F,
  fg: (_: F) => G,
  gh: (_: G) => H,
  hi: (_: H) => I,
  ij: (_: I) => J,
  jk: (_: J) => K,
  kl: (_: K) => L,
  lm: (_: L) => M,
  mn: (_: M) => N,
  no: (_: N) => O,
  op: (_: O) => P,
  pq: (_: P) => Q,
  qr: (_: Q) => R,
  rs: (_: R) => S,
  st: (_: S) => T,
  tu: (_: T) => U
): U;

export function pipe(self: unknown, ...fns: Array<(v: unknown) => unknown>): unknown {
  return fns.reduce((acc, fn) => fn(acc), self);
}

export function pipeAsync<A, B>(value: A, ab: (_: Awaited<A>) => Promise<B>): Promise<B>;
export function pipeAsync<A, B, C>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>
): Promise<C>;
export function pipeAsync<A, B, C, D>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>
): Promise<D>;
export function pipeAsync<A, B, C, D, E>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>
): Promise<E>;
export function pipeAsync<A, B, C, D, E, F>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>
): Promise<F>;
export function pipeAsync<A, B, C, D, E, F, G>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>
): Promise<G>;
export function pipeAsync<A, B, C, D, E, F, G, H>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>
): Promise<H>;
export function pipeAsync<A, B, C, D, E, F, G, H, I>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>
): Promise<I>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>
): Promise<J>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>
): Promise<K>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>
): Promise<L>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>
): Promise<M>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>
): Promise<N>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>
): Promise<O>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>,
  op: (_: Awaited<O>) => P | Promise<P>
): Promise<P>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>,
  op: (_: Awaited<O>) => P | Promise<P>,
  pq: (_: Awaited<P>) => Q | Promise<Q>
): Promise<Q>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>,
  op: (_: Awaited<O>) => P | Promise<P>,
  pq: (_: Awaited<P>) => Q | Promise<Q>,
  qr: (_: Awaited<Q>) => R | Promise<R>
): Promise<R>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>,
  op: (_: Awaited<O>) => P | Promise<P>,
  pq: (_: Awaited<P>) => Q | Promise<Q>,
  qr: (_: Awaited<Q>) => R | Promise<R>,
  rs: (_: Awaited<R>) => S | Promise<S>
): Promise<S>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>,
  op: (_: Awaited<O>) => P | Promise<P>,
  pq: (_: Awaited<P>) => Q | Promise<Q>,
  qr: (_: Awaited<Q>) => R | Promise<R>,
  rs: (_: Awaited<R>) => S | Promise<S>,
  st: (_: Awaited<S>) => T | Promise<T>
): Promise<T>;
export function pipeAsync<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U>(
  value: A,
  ab: (_: Awaited<A>) => B | Promise<B>,
  bc: (_: Awaited<B>) => C | Promise<C>,
  cd: (_: Awaited<C>) => D | Promise<D>,
  de: (_: Awaited<D>) => E | Promise<E>,
  ef: (_: Awaited<E>) => F | Promise<F>,
  fg: (_: Awaited<F>) => G | Promise<G>,
  gh: (_: Awaited<G>) => H | Promise<H>,
  hi: (_: Awaited<H>) => I | Promise<I>,
  ij: (_: Awaited<I>) => J | Promise<J>,
  jk: (_: Awaited<J>) => K | Promise<K>,
  kl: (_: Awaited<K>) => L | Promise<L>,
  lm: (_: Awaited<L>) => M | Promise<M>,
  mn: (_: Awaited<M>) => N | Promise<N>,
  no: (_: Awaited<N>) => O | Promise<O>,
  op: (_: Awaited<O>) => P | Promise<P>,
  pq: (_: Awaited<P>) => Q | Promise<Q>,
  qr: (_: Awaited<Q>) => R | Promise<R>,
  rs: (_: Awaited<R>) => S | Promise<S>,
  st: (_: Awaited<S>) => T | Promise<T>,
  tu: (_: Awaited<T>) => U | Promise<U>
): Promise<U>;
export function pipeAsync(
  self: unknown,
  ...fns: Array<(v: unknown) => Promise<unknown>>
): unknown {
  return fns.reduce(async (acc, fn) => {
    return await fn(await acc);
  }, self);
}

export function flow<A, B>(ab: (a: A) => B): (a: A) => B;
export function flow<A, B, C>(ab: (a: A) => B, bc: (b: B) => C): (a: A) => C;
export function flow<A, B, C, D>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D
): (a: A) => D;
export function flow<A, B, C, D, E>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E
): (a: A) => E;
export function flow<A, B, C, D, E, F>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F
): (a: A) => F;
export function flow<A, B, C, D, E, F, G>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G
): (a: A) => G;
export function flow<A, B, C, D, E, F, G, H>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H
): (a: A) => H;
export function flow<A, B, C, D, E, F, G, H, I>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I
): (a: A) => I;
export function flow<A, B, C, D, E, F, G, H, I, J>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J
): (a: A) => J;
export function flow<A, B, C, D, E, F, G, H, I, J, K>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K
): (a: A) => K;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L
): (a: A) => L;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M
): (a: A) => M;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N
): (a: A) => N;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N,
  no: (n: N) => O
): (a: A) => O;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N,
  no: (n: N) => O,
  op: (o: O) => P
): (a: A) => P;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N,
  no: (n: N) => O,
  op: (o: O) => P,
  pq: (p: P) => Q
): (a: A) => Q;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N,
  no: (n: N) => O,
  op: (o: O) => P,
  pq: (p: P) => Q,
  qr: (q: Q) => R
): (a: A) => R;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N,
  no: (n: N) => O,
  op: (o: O) => P,
  pq: (p: P) => Q,
  qr: (q: Q) => R,
  rs: (r: R) => S
): (a: A) => S;
export function flow<A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T>(
  ab: (a: A) => B,
  bc: (b: B) => C,
  cd: (c: C) => D,
  de: (d: D) => E,
  ef: (e: E) => F,
  fg: (f: F) => G,
  gh: (g: G) => H,
  hi: (h: H) => I,
  ij: (i: I) => J,
  jk: (j: J) => K,
  kl: (k: K) => L,
  lm: (l: L) => M,
  mn: (m: M) => N,
  no: (n: N) => O,
  op: (o: O) => P,
  pq: (p: P) => Q,
  qr: (q: Q) => R,
  rs: (r: R) => S,
  st: (s: S) => T
): (a: A) => T;
/**
 * Composes functions from left to right, returning a new function.
 * @param fns - The sequence of functions to compose.
 * @returns A function that takes an argument of type `A` and returns a value of type `T`.
 */
export function flow(...fns: Array<(value: unknown) => unknown>) {
  return (x: unknown) => fns.reduce((v, f) => f(v), x);
}
