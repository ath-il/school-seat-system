
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model auth_user
 * Django authentication user table (read-only for Auth.js PBKDF2 verification).
 * Preserved exactly as created by Django's auth migrations.
 */
export type auth_user = $Result.DefaultSelection<Prisma.$auth_userPayload>
/**
 * Model SchoolClass
 * 
 */
export type SchoolClass = $Result.DefaultSelection<Prisma.$SchoolClassPayload>
/**
 * Model Student
 * 
 */
export type Student = $Result.DefaultSelection<Prisma.$StudentPayload>
/**
 * Model Room
 * 
 */
export type Room = $Result.DefaultSelection<Prisma.$RoomPayload>
/**
 * Model Bench
 * 
 */
export type Bench = $Result.DefaultSelection<Prisma.$BenchPayload>
/**
 * Model Exam
 * 
 */
export type Exam = $Result.DefaultSelection<Prisma.$ExamPayload>
/**
 * Model ExamBenchOverride
 * 
 */
export type ExamBenchOverride = $Result.DefaultSelection<Prisma.$ExamBenchOverridePayload>
/**
 * Model ExamClass
 * 
 */
export type ExamClass = $Result.DefaultSelection<Prisma.$ExamClassPayload>
/**
 * Model ExamRegistration
 * 
 */
export type ExamRegistration = $Result.DefaultSelection<Prisma.$ExamRegistrationPayload>
/**
 * Model Allocation
 * 
 */
export type Allocation = $Result.DefaultSelection<Prisma.$AllocationPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Auth_users
 * const auth_users = await prisma.auth_user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Auth_users
   * const auth_users = await prisma.auth_user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.auth_user`: Exposes CRUD operations for the **auth_user** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Auth_users
    * const auth_users = await prisma.auth_user.findMany()
    * ```
    */
  get auth_user(): Prisma.auth_userDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.schoolClass`: Exposes CRUD operations for the **SchoolClass** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SchoolClasses
    * const schoolClasses = await prisma.schoolClass.findMany()
    * ```
    */
  get schoolClass(): Prisma.SchoolClassDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.student`: Exposes CRUD operations for the **Student** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Students
    * const students = await prisma.student.findMany()
    * ```
    */
  get student(): Prisma.StudentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.room`: Exposes CRUD operations for the **Room** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rooms
    * const rooms = await prisma.room.findMany()
    * ```
    */
  get room(): Prisma.RoomDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bench`: Exposes CRUD operations for the **Bench** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Benches
    * const benches = await prisma.bench.findMany()
    * ```
    */
  get bench(): Prisma.BenchDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.exam`: Exposes CRUD operations for the **Exam** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Exams
    * const exams = await prisma.exam.findMany()
    * ```
    */
  get exam(): Prisma.ExamDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.examBenchOverride`: Exposes CRUD operations for the **ExamBenchOverride** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExamBenchOverrides
    * const examBenchOverrides = await prisma.examBenchOverride.findMany()
    * ```
    */
  get examBenchOverride(): Prisma.ExamBenchOverrideDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.examClass`: Exposes CRUD operations for the **ExamClass** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExamClasses
    * const examClasses = await prisma.examClass.findMany()
    * ```
    */
  get examClass(): Prisma.ExamClassDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.examRegistration`: Exposes CRUD operations for the **ExamRegistration** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExamRegistrations
    * const examRegistrations = await prisma.examRegistration.findMany()
    * ```
    */
  get examRegistration(): Prisma.ExamRegistrationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.allocation`: Exposes CRUD operations for the **Allocation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Allocations
    * const allocations = await prisma.allocation.findMany()
    * ```
    */
  get allocation(): Prisma.AllocationDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.1
   * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    auth_user: 'auth_user',
    SchoolClass: 'SchoolClass',
    Student: 'Student',
    Room: 'Room',
    Bench: 'Bench',
    Exam: 'Exam',
    ExamBenchOverride: 'ExamBenchOverride',
    ExamClass: 'ExamClass',
    ExamRegistration: 'ExamRegistration',
    Allocation: 'Allocation'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "auth_user" | "schoolClass" | "student" | "room" | "bench" | "exam" | "examBenchOverride" | "examClass" | "examRegistration" | "allocation"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      auth_user: {
        payload: Prisma.$auth_userPayload<ExtArgs>
        fields: Prisma.auth_userFieldRefs
        operations: {
          findUnique: {
            args: Prisma.auth_userFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.auth_userFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>
          }
          findFirst: {
            args: Prisma.auth_userFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.auth_userFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>
          }
          findMany: {
            args: Prisma.auth_userFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>[]
          }
          create: {
            args: Prisma.auth_userCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>
          }
          createMany: {
            args: Prisma.auth_userCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.auth_userCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>[]
          }
          delete: {
            args: Prisma.auth_userDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>
          }
          update: {
            args: Prisma.auth_userUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>
          }
          deleteMany: {
            args: Prisma.auth_userDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.auth_userUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.auth_userUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>[]
          }
          upsert: {
            args: Prisma.auth_userUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$auth_userPayload>
          }
          aggregate: {
            args: Prisma.Auth_userAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuth_user>
          }
          groupBy: {
            args: Prisma.auth_userGroupByArgs<ExtArgs>
            result: $Utils.Optional<Auth_userGroupByOutputType>[]
          }
          count: {
            args: Prisma.auth_userCountArgs<ExtArgs>
            result: $Utils.Optional<Auth_userCountAggregateOutputType> | number
          }
        }
      }
      SchoolClass: {
        payload: Prisma.$SchoolClassPayload<ExtArgs>
        fields: Prisma.SchoolClassFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SchoolClassFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SchoolClassFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>
          }
          findFirst: {
            args: Prisma.SchoolClassFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SchoolClassFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>
          }
          findMany: {
            args: Prisma.SchoolClassFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>[]
          }
          create: {
            args: Prisma.SchoolClassCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>
          }
          createMany: {
            args: Prisma.SchoolClassCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SchoolClassCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>[]
          }
          delete: {
            args: Prisma.SchoolClassDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>
          }
          update: {
            args: Prisma.SchoolClassUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>
          }
          deleteMany: {
            args: Prisma.SchoolClassDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SchoolClassUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SchoolClassUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>[]
          }
          upsert: {
            args: Prisma.SchoolClassUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolClassPayload>
          }
          aggregate: {
            args: Prisma.SchoolClassAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSchoolClass>
          }
          groupBy: {
            args: Prisma.SchoolClassGroupByArgs<ExtArgs>
            result: $Utils.Optional<SchoolClassGroupByOutputType>[]
          }
          count: {
            args: Prisma.SchoolClassCountArgs<ExtArgs>
            result: $Utils.Optional<SchoolClassCountAggregateOutputType> | number
          }
        }
      }
      Student: {
        payload: Prisma.$StudentPayload<ExtArgs>
        fields: Prisma.StudentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findFirst: {
            args: Prisma.StudentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findMany: {
            args: Prisma.StudentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          create: {
            args: Prisma.StudentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          createMany: {
            args: Prisma.StudentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          delete: {
            args: Prisma.StudentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          update: {
            args: Prisma.StudentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          deleteMany: {
            args: Prisma.StudentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.StudentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          upsert: {
            args: Prisma.StudentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          aggregate: {
            args: Prisma.StudentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudent>
          }
          groupBy: {
            args: Prisma.StudentGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentCountArgs<ExtArgs>
            result: $Utils.Optional<StudentCountAggregateOutputType> | number
          }
        }
      }
      Room: {
        payload: Prisma.$RoomPayload<ExtArgs>
        fields: Prisma.RoomFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoomFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoomFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          findFirst: {
            args: Prisma.RoomFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoomFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          findMany: {
            args: Prisma.RoomFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>[]
          }
          create: {
            args: Prisma.RoomCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          createMany: {
            args: Prisma.RoomCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoomCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>[]
          }
          delete: {
            args: Prisma.RoomDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          update: {
            args: Prisma.RoomUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          deleteMany: {
            args: Prisma.RoomDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoomUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoomUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>[]
          }
          upsert: {
            args: Prisma.RoomUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomPayload>
          }
          aggregate: {
            args: Prisma.RoomAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoom>
          }
          groupBy: {
            args: Prisma.RoomGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoomGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoomCountArgs<ExtArgs>
            result: $Utils.Optional<RoomCountAggregateOutputType> | number
          }
        }
      }
      Bench: {
        payload: Prisma.$BenchPayload<ExtArgs>
        fields: Prisma.BenchFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BenchFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BenchFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>
          }
          findFirst: {
            args: Prisma.BenchFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BenchFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>
          }
          findMany: {
            args: Prisma.BenchFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>[]
          }
          create: {
            args: Prisma.BenchCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>
          }
          createMany: {
            args: Prisma.BenchCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BenchCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>[]
          }
          delete: {
            args: Prisma.BenchDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>
          }
          update: {
            args: Prisma.BenchUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>
          }
          deleteMany: {
            args: Prisma.BenchDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BenchUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BenchUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>[]
          }
          upsert: {
            args: Prisma.BenchUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BenchPayload>
          }
          aggregate: {
            args: Prisma.BenchAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBench>
          }
          groupBy: {
            args: Prisma.BenchGroupByArgs<ExtArgs>
            result: $Utils.Optional<BenchGroupByOutputType>[]
          }
          count: {
            args: Prisma.BenchCountArgs<ExtArgs>
            result: $Utils.Optional<BenchCountAggregateOutputType> | number
          }
        }
      }
      Exam: {
        payload: Prisma.$ExamPayload<ExtArgs>
        fields: Prisma.ExamFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          findFirst: {
            args: Prisma.ExamFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          findMany: {
            args: Prisma.ExamFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>[]
          }
          create: {
            args: Prisma.ExamCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          createMany: {
            args: Prisma.ExamCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>[]
          }
          delete: {
            args: Prisma.ExamDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          update: {
            args: Prisma.ExamUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          deleteMany: {
            args: Prisma.ExamDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExamUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>[]
          }
          upsert: {
            args: Prisma.ExamUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamPayload>
          }
          aggregate: {
            args: Prisma.ExamAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExam>
          }
          groupBy: {
            args: Prisma.ExamGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamCountArgs<ExtArgs>
            result: $Utils.Optional<ExamCountAggregateOutputType> | number
          }
        }
      }
      ExamBenchOverride: {
        payload: Prisma.$ExamBenchOverridePayload<ExtArgs>
        fields: Prisma.ExamBenchOverrideFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamBenchOverrideFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamBenchOverrideFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>
          }
          findFirst: {
            args: Prisma.ExamBenchOverrideFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamBenchOverrideFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>
          }
          findMany: {
            args: Prisma.ExamBenchOverrideFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>[]
          }
          create: {
            args: Prisma.ExamBenchOverrideCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>
          }
          createMany: {
            args: Prisma.ExamBenchOverrideCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamBenchOverrideCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>[]
          }
          delete: {
            args: Prisma.ExamBenchOverrideDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>
          }
          update: {
            args: Prisma.ExamBenchOverrideUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>
          }
          deleteMany: {
            args: Prisma.ExamBenchOverrideDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamBenchOverrideUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExamBenchOverrideUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>[]
          }
          upsert: {
            args: Prisma.ExamBenchOverrideUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamBenchOverridePayload>
          }
          aggregate: {
            args: Prisma.ExamBenchOverrideAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExamBenchOverride>
          }
          groupBy: {
            args: Prisma.ExamBenchOverrideGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamBenchOverrideGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamBenchOverrideCountArgs<ExtArgs>
            result: $Utils.Optional<ExamBenchOverrideCountAggregateOutputType> | number
          }
        }
      }
      ExamClass: {
        payload: Prisma.$ExamClassPayload<ExtArgs>
        fields: Prisma.ExamClassFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamClassFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamClassFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>
          }
          findFirst: {
            args: Prisma.ExamClassFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamClassFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>
          }
          findMany: {
            args: Prisma.ExamClassFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>[]
          }
          create: {
            args: Prisma.ExamClassCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>
          }
          createMany: {
            args: Prisma.ExamClassCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamClassCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>[]
          }
          delete: {
            args: Prisma.ExamClassDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>
          }
          update: {
            args: Prisma.ExamClassUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>
          }
          deleteMany: {
            args: Prisma.ExamClassDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamClassUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExamClassUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>[]
          }
          upsert: {
            args: Prisma.ExamClassUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamClassPayload>
          }
          aggregate: {
            args: Prisma.ExamClassAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExamClass>
          }
          groupBy: {
            args: Prisma.ExamClassGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamClassGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamClassCountArgs<ExtArgs>
            result: $Utils.Optional<ExamClassCountAggregateOutputType> | number
          }
        }
      }
      ExamRegistration: {
        payload: Prisma.$ExamRegistrationPayload<ExtArgs>
        fields: Prisma.ExamRegistrationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExamRegistrationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExamRegistrationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>
          }
          findFirst: {
            args: Prisma.ExamRegistrationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExamRegistrationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>
          }
          findMany: {
            args: Prisma.ExamRegistrationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>[]
          }
          create: {
            args: Prisma.ExamRegistrationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>
          }
          createMany: {
            args: Prisma.ExamRegistrationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExamRegistrationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>[]
          }
          delete: {
            args: Prisma.ExamRegistrationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>
          }
          update: {
            args: Prisma.ExamRegistrationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>
          }
          deleteMany: {
            args: Prisma.ExamRegistrationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExamRegistrationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExamRegistrationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>[]
          }
          upsert: {
            args: Prisma.ExamRegistrationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExamRegistrationPayload>
          }
          aggregate: {
            args: Prisma.ExamRegistrationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExamRegistration>
          }
          groupBy: {
            args: Prisma.ExamRegistrationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExamRegistrationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExamRegistrationCountArgs<ExtArgs>
            result: $Utils.Optional<ExamRegistrationCountAggregateOutputType> | number
          }
        }
      }
      Allocation: {
        payload: Prisma.$AllocationPayload<ExtArgs>
        fields: Prisma.AllocationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AllocationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AllocationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>
          }
          findFirst: {
            args: Prisma.AllocationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AllocationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>
          }
          findMany: {
            args: Prisma.AllocationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>[]
          }
          create: {
            args: Prisma.AllocationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>
          }
          createMany: {
            args: Prisma.AllocationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AllocationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>[]
          }
          delete: {
            args: Prisma.AllocationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>
          }
          update: {
            args: Prisma.AllocationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>
          }
          deleteMany: {
            args: Prisma.AllocationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AllocationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AllocationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>[]
          }
          upsert: {
            args: Prisma.AllocationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AllocationPayload>
          }
          aggregate: {
            args: Prisma.AllocationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAllocation>
          }
          groupBy: {
            args: Prisma.AllocationGroupByArgs<ExtArgs>
            result: $Utils.Optional<AllocationGroupByOutputType>[]
          }
          count: {
            args: Prisma.AllocationCountArgs<ExtArgs>
            result: $Utils.Optional<AllocationCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    auth_user?: auth_userOmit
    schoolClass?: SchoolClassOmit
    student?: StudentOmit
    room?: RoomOmit
    bench?: BenchOmit
    exam?: ExamOmit
    examBenchOverride?: ExamBenchOverrideOmit
    examClass?: ExamClassOmit
    examRegistration?: ExamRegistrationOmit
    allocation?: AllocationOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type SchoolClassCountOutputType
   */

  export type SchoolClassCountOutputType = {
    students: number
    exam_classes: number
  }

  export type SchoolClassCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    students?: boolean | SchoolClassCountOutputTypeCountStudentsArgs
    exam_classes?: boolean | SchoolClassCountOutputTypeCountExam_classesArgs
  }

  // Custom InputTypes
  /**
   * SchoolClassCountOutputType without action
   */
  export type SchoolClassCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClassCountOutputType
     */
    select?: SchoolClassCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SchoolClassCountOutputType without action
   */
  export type SchoolClassCountOutputTypeCountStudentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
  }

  /**
   * SchoolClassCountOutputType without action
   */
  export type SchoolClassCountOutputTypeCountExam_classesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamClassWhereInput
  }


  /**
   * Count Type StudentCountOutputType
   */

  export type StudentCountOutputType = {
    registrations: number
    allocations: number
  }

  export type StudentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrations?: boolean | StudentCountOutputTypeCountRegistrationsArgs
    allocations?: boolean | StudentCountOutputTypeCountAllocationsArgs
  }

  // Custom InputTypes
  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentCountOutputType
     */
    select?: StudentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountRegistrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamRegistrationWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AllocationWhereInput
  }


  /**
   * Count Type RoomCountOutputType
   */

  export type RoomCountOutputType = {
    benches: number
  }

  export type RoomCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    benches?: boolean | RoomCountOutputTypeCountBenchesArgs
  }

  // Custom InputTypes
  /**
   * RoomCountOutputType without action
   */
  export type RoomCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomCountOutputType
     */
    select?: RoomCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoomCountOutputType without action
   */
  export type RoomCountOutputTypeCountBenchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BenchWhereInput
  }


  /**
   * Count Type BenchCountOutputType
   */

  export type BenchCountOutputType = {
    allocations: number
    bench_overrides: number
  }

  export type BenchCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    allocations?: boolean | BenchCountOutputTypeCountAllocationsArgs
    bench_overrides?: boolean | BenchCountOutputTypeCountBench_overridesArgs
  }

  // Custom InputTypes
  /**
   * BenchCountOutputType without action
   */
  export type BenchCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BenchCountOutputType
     */
    select?: BenchCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * BenchCountOutputType without action
   */
  export type BenchCountOutputTypeCountAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AllocationWhereInput
  }

  /**
   * BenchCountOutputType without action
   */
  export type BenchCountOutputTypeCountBench_overridesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamBenchOverrideWhereInput
  }


  /**
   * Count Type ExamCountOutputType
   */

  export type ExamCountOutputType = {
    registrations: number
    allocations: number
    bench_overrides: number
    exam_classes: number
  }

  export type ExamCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrations?: boolean | ExamCountOutputTypeCountRegistrationsArgs
    allocations?: boolean | ExamCountOutputTypeCountAllocationsArgs
    bench_overrides?: boolean | ExamCountOutputTypeCountBench_overridesArgs
    exam_classes?: boolean | ExamCountOutputTypeCountExam_classesArgs
  }

  // Custom InputTypes
  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamCountOutputType
     */
    select?: ExamCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountRegistrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamRegistrationWhereInput
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountAllocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AllocationWhereInput
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountBench_overridesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamBenchOverrideWhereInput
  }

  /**
   * ExamCountOutputType without action
   */
  export type ExamCountOutputTypeCountExam_classesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamClassWhereInput
  }


  /**
   * Models
   */

  /**
   * Model auth_user
   */

  export type AggregateAuth_user = {
    _count: Auth_userCountAggregateOutputType | null
    _avg: Auth_userAvgAggregateOutputType | null
    _sum: Auth_userSumAggregateOutputType | null
    _min: Auth_userMinAggregateOutputType | null
    _max: Auth_userMaxAggregateOutputType | null
  }

  export type Auth_userAvgAggregateOutputType = {
    id: number | null
  }

  export type Auth_userSumAggregateOutputType = {
    id: number | null
  }

  export type Auth_userMinAggregateOutputType = {
    id: number | null
    password: string | null
    last_login: Date | null
    is_superuser: boolean | null
    username: string | null
    first_name: string | null
    last_name: string | null
    email: string | null
    is_staff: boolean | null
    is_active: boolean | null
    date_joined: Date | null
  }

  export type Auth_userMaxAggregateOutputType = {
    id: number | null
    password: string | null
    last_login: Date | null
    is_superuser: boolean | null
    username: string | null
    first_name: string | null
    last_name: string | null
    email: string | null
    is_staff: boolean | null
    is_active: boolean | null
    date_joined: Date | null
  }

  export type Auth_userCountAggregateOutputType = {
    id: number
    password: number
    last_login: number
    is_superuser: number
    username: number
    first_name: number
    last_name: number
    email: number
    is_staff: number
    is_active: number
    date_joined: number
    _all: number
  }


  export type Auth_userAvgAggregateInputType = {
    id?: true
  }

  export type Auth_userSumAggregateInputType = {
    id?: true
  }

  export type Auth_userMinAggregateInputType = {
    id?: true
    password?: true
    last_login?: true
    is_superuser?: true
    username?: true
    first_name?: true
    last_name?: true
    email?: true
    is_staff?: true
    is_active?: true
    date_joined?: true
  }

  export type Auth_userMaxAggregateInputType = {
    id?: true
    password?: true
    last_login?: true
    is_superuser?: true
    username?: true
    first_name?: true
    last_name?: true
    email?: true
    is_staff?: true
    is_active?: true
    date_joined?: true
  }

  export type Auth_userCountAggregateInputType = {
    id?: true
    password?: true
    last_login?: true
    is_superuser?: true
    username?: true
    first_name?: true
    last_name?: true
    email?: true
    is_staff?: true
    is_active?: true
    date_joined?: true
    _all?: true
  }

  export type Auth_userAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which auth_user to aggregate.
     */
    where?: auth_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of auth_users to fetch.
     */
    orderBy?: auth_userOrderByWithRelationInput | auth_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: auth_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` auth_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` auth_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned auth_users
    **/
    _count?: true | Auth_userCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Auth_userAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Auth_userSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Auth_userMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Auth_userMaxAggregateInputType
  }

  export type GetAuth_userAggregateType<T extends Auth_userAggregateArgs> = {
        [P in keyof T & keyof AggregateAuth_user]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuth_user[P]>
      : GetScalarType<T[P], AggregateAuth_user[P]>
  }




  export type auth_userGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: auth_userWhereInput
    orderBy?: auth_userOrderByWithAggregationInput | auth_userOrderByWithAggregationInput[]
    by: Auth_userScalarFieldEnum[] | Auth_userScalarFieldEnum
    having?: auth_userScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Auth_userCountAggregateInputType | true
    _avg?: Auth_userAvgAggregateInputType
    _sum?: Auth_userSumAggregateInputType
    _min?: Auth_userMinAggregateInputType
    _max?: Auth_userMaxAggregateInputType
  }

  export type Auth_userGroupByOutputType = {
    id: number
    password: string
    last_login: Date | null
    is_superuser: boolean
    username: string
    first_name: string
    last_name: string
    email: string
    is_staff: boolean
    is_active: boolean
    date_joined: Date
    _count: Auth_userCountAggregateOutputType | null
    _avg: Auth_userAvgAggregateOutputType | null
    _sum: Auth_userSumAggregateOutputType | null
    _min: Auth_userMinAggregateOutputType | null
    _max: Auth_userMaxAggregateOutputType | null
  }

  type GetAuth_userGroupByPayload<T extends auth_userGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Auth_userGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Auth_userGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Auth_userGroupByOutputType[P]>
            : GetScalarType<T[P], Auth_userGroupByOutputType[P]>
        }
      >
    >


  export type auth_userSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    password?: boolean
    last_login?: boolean
    is_superuser?: boolean
    username?: boolean
    first_name?: boolean
    last_name?: boolean
    email?: boolean
    is_staff?: boolean
    is_active?: boolean
    date_joined?: boolean
  }, ExtArgs["result"]["auth_user"]>

  export type auth_userSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    password?: boolean
    last_login?: boolean
    is_superuser?: boolean
    username?: boolean
    first_name?: boolean
    last_name?: boolean
    email?: boolean
    is_staff?: boolean
    is_active?: boolean
    date_joined?: boolean
  }, ExtArgs["result"]["auth_user"]>

  export type auth_userSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    password?: boolean
    last_login?: boolean
    is_superuser?: boolean
    username?: boolean
    first_name?: boolean
    last_name?: boolean
    email?: boolean
    is_staff?: boolean
    is_active?: boolean
    date_joined?: boolean
  }, ExtArgs["result"]["auth_user"]>

  export type auth_userSelectScalar = {
    id?: boolean
    password?: boolean
    last_login?: boolean
    is_superuser?: boolean
    username?: boolean
    first_name?: boolean
    last_name?: boolean
    email?: boolean
    is_staff?: boolean
    is_active?: boolean
    date_joined?: boolean
  }

  export type auth_userOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "password" | "last_login" | "is_superuser" | "username" | "first_name" | "last_name" | "email" | "is_staff" | "is_active" | "date_joined", ExtArgs["result"]["auth_user"]>

  export type $auth_userPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "auth_user"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      password: string
      last_login: Date | null
      is_superuser: boolean
      username: string
      first_name: string
      last_name: string
      email: string
      is_staff: boolean
      is_active: boolean
      date_joined: Date
    }, ExtArgs["result"]["auth_user"]>
    composites: {}
  }

  type auth_userGetPayload<S extends boolean | null | undefined | auth_userDefaultArgs> = $Result.GetResult<Prisma.$auth_userPayload, S>

  type auth_userCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<auth_userFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Auth_userCountAggregateInputType | true
    }

  export interface auth_userDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['auth_user'], meta: { name: 'auth_user' } }
    /**
     * Find zero or one Auth_user that matches the filter.
     * @param {auth_userFindUniqueArgs} args - Arguments to find a Auth_user
     * @example
     * // Get one Auth_user
     * const auth_user = await prisma.auth_user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends auth_userFindUniqueArgs>(args: SelectSubset<T, auth_userFindUniqueArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Auth_user that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {auth_userFindUniqueOrThrowArgs} args - Arguments to find a Auth_user
     * @example
     * // Get one Auth_user
     * const auth_user = await prisma.auth_user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends auth_userFindUniqueOrThrowArgs>(args: SelectSubset<T, auth_userFindUniqueOrThrowArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Auth_user that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {auth_userFindFirstArgs} args - Arguments to find a Auth_user
     * @example
     * // Get one Auth_user
     * const auth_user = await prisma.auth_user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends auth_userFindFirstArgs>(args?: SelectSubset<T, auth_userFindFirstArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Auth_user that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {auth_userFindFirstOrThrowArgs} args - Arguments to find a Auth_user
     * @example
     * // Get one Auth_user
     * const auth_user = await prisma.auth_user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends auth_userFindFirstOrThrowArgs>(args?: SelectSubset<T, auth_userFindFirstOrThrowArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Auth_users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {auth_userFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Auth_users
     * const auth_users = await prisma.auth_user.findMany()
     * 
     * // Get first 10 Auth_users
     * const auth_users = await prisma.auth_user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auth_userWithIdOnly = await prisma.auth_user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends auth_userFindManyArgs>(args?: SelectSubset<T, auth_userFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Auth_user.
     * @param {auth_userCreateArgs} args - Arguments to create a Auth_user.
     * @example
     * // Create one Auth_user
     * const Auth_user = await prisma.auth_user.create({
     *   data: {
     *     // ... data to create a Auth_user
     *   }
     * })
     * 
     */
    create<T extends auth_userCreateArgs>(args: SelectSubset<T, auth_userCreateArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Auth_users.
     * @param {auth_userCreateManyArgs} args - Arguments to create many Auth_users.
     * @example
     * // Create many Auth_users
     * const auth_user = await prisma.auth_user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends auth_userCreateManyArgs>(args?: SelectSubset<T, auth_userCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Auth_users and returns the data saved in the database.
     * @param {auth_userCreateManyAndReturnArgs} args - Arguments to create many Auth_users.
     * @example
     * // Create many Auth_users
     * const auth_user = await prisma.auth_user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Auth_users and only return the `id`
     * const auth_userWithIdOnly = await prisma.auth_user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends auth_userCreateManyAndReturnArgs>(args?: SelectSubset<T, auth_userCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Auth_user.
     * @param {auth_userDeleteArgs} args - Arguments to delete one Auth_user.
     * @example
     * // Delete one Auth_user
     * const Auth_user = await prisma.auth_user.delete({
     *   where: {
     *     // ... filter to delete one Auth_user
     *   }
     * })
     * 
     */
    delete<T extends auth_userDeleteArgs>(args: SelectSubset<T, auth_userDeleteArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Auth_user.
     * @param {auth_userUpdateArgs} args - Arguments to update one Auth_user.
     * @example
     * // Update one Auth_user
     * const auth_user = await prisma.auth_user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends auth_userUpdateArgs>(args: SelectSubset<T, auth_userUpdateArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Auth_users.
     * @param {auth_userDeleteManyArgs} args - Arguments to filter Auth_users to delete.
     * @example
     * // Delete a few Auth_users
     * const { count } = await prisma.auth_user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends auth_userDeleteManyArgs>(args?: SelectSubset<T, auth_userDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Auth_users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {auth_userUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Auth_users
     * const auth_user = await prisma.auth_user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends auth_userUpdateManyArgs>(args: SelectSubset<T, auth_userUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Auth_users and returns the data updated in the database.
     * @param {auth_userUpdateManyAndReturnArgs} args - Arguments to update many Auth_users.
     * @example
     * // Update many Auth_users
     * const auth_user = await prisma.auth_user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Auth_users and only return the `id`
     * const auth_userWithIdOnly = await prisma.auth_user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends auth_userUpdateManyAndReturnArgs>(args: SelectSubset<T, auth_userUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Auth_user.
     * @param {auth_userUpsertArgs} args - Arguments to update or create a Auth_user.
     * @example
     * // Update or create a Auth_user
     * const auth_user = await prisma.auth_user.upsert({
     *   create: {
     *     // ... data to create a Auth_user
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Auth_user we want to update
     *   }
     * })
     */
    upsert<T extends auth_userUpsertArgs>(args: SelectSubset<T, auth_userUpsertArgs<ExtArgs>>): Prisma__auth_userClient<$Result.GetResult<Prisma.$auth_userPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Auth_users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {auth_userCountArgs} args - Arguments to filter Auth_users to count.
     * @example
     * // Count the number of Auth_users
     * const count = await prisma.auth_user.count({
     *   where: {
     *     // ... the filter for the Auth_users we want to count
     *   }
     * })
    **/
    count<T extends auth_userCountArgs>(
      args?: Subset<T, auth_userCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Auth_userCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Auth_user.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Auth_userAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Auth_userAggregateArgs>(args: Subset<T, Auth_userAggregateArgs>): Prisma.PrismaPromise<GetAuth_userAggregateType<T>>

    /**
     * Group by Auth_user.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {auth_userGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends auth_userGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: auth_userGroupByArgs['orderBy'] }
        : { orderBy?: auth_userGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, auth_userGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuth_userGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the auth_user model
   */
  readonly fields: auth_userFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for auth_user.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__auth_userClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the auth_user model
   */
  interface auth_userFieldRefs {
    readonly id: FieldRef<"auth_user", 'Int'>
    readonly password: FieldRef<"auth_user", 'String'>
    readonly last_login: FieldRef<"auth_user", 'DateTime'>
    readonly is_superuser: FieldRef<"auth_user", 'Boolean'>
    readonly username: FieldRef<"auth_user", 'String'>
    readonly first_name: FieldRef<"auth_user", 'String'>
    readonly last_name: FieldRef<"auth_user", 'String'>
    readonly email: FieldRef<"auth_user", 'String'>
    readonly is_staff: FieldRef<"auth_user", 'Boolean'>
    readonly is_active: FieldRef<"auth_user", 'Boolean'>
    readonly date_joined: FieldRef<"auth_user", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * auth_user findUnique
   */
  export type auth_userFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * Filter, which auth_user to fetch.
     */
    where: auth_userWhereUniqueInput
  }

  /**
   * auth_user findUniqueOrThrow
   */
  export type auth_userFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * Filter, which auth_user to fetch.
     */
    where: auth_userWhereUniqueInput
  }

  /**
   * auth_user findFirst
   */
  export type auth_userFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * Filter, which auth_user to fetch.
     */
    where?: auth_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of auth_users to fetch.
     */
    orderBy?: auth_userOrderByWithRelationInput | auth_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for auth_users.
     */
    cursor?: auth_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` auth_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` auth_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of auth_users.
     */
    distinct?: Auth_userScalarFieldEnum | Auth_userScalarFieldEnum[]
  }

  /**
   * auth_user findFirstOrThrow
   */
  export type auth_userFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * Filter, which auth_user to fetch.
     */
    where?: auth_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of auth_users to fetch.
     */
    orderBy?: auth_userOrderByWithRelationInput | auth_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for auth_users.
     */
    cursor?: auth_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` auth_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` auth_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of auth_users.
     */
    distinct?: Auth_userScalarFieldEnum | Auth_userScalarFieldEnum[]
  }

  /**
   * auth_user findMany
   */
  export type auth_userFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * Filter, which auth_users to fetch.
     */
    where?: auth_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of auth_users to fetch.
     */
    orderBy?: auth_userOrderByWithRelationInput | auth_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing auth_users.
     */
    cursor?: auth_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` auth_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` auth_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of auth_users.
     */
    distinct?: Auth_userScalarFieldEnum | Auth_userScalarFieldEnum[]
  }

  /**
   * auth_user create
   */
  export type auth_userCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * The data needed to create a auth_user.
     */
    data: XOR<auth_userCreateInput, auth_userUncheckedCreateInput>
  }

  /**
   * auth_user createMany
   */
  export type auth_userCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many auth_users.
     */
    data: auth_userCreateManyInput | auth_userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * auth_user createManyAndReturn
   */
  export type auth_userCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * The data used to create many auth_users.
     */
    data: auth_userCreateManyInput | auth_userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * auth_user update
   */
  export type auth_userUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * The data needed to update a auth_user.
     */
    data: XOR<auth_userUpdateInput, auth_userUncheckedUpdateInput>
    /**
     * Choose, which auth_user to update.
     */
    where: auth_userWhereUniqueInput
  }

  /**
   * auth_user updateMany
   */
  export type auth_userUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update auth_users.
     */
    data: XOR<auth_userUpdateManyMutationInput, auth_userUncheckedUpdateManyInput>
    /**
     * Filter which auth_users to update
     */
    where?: auth_userWhereInput
    /**
     * Limit how many auth_users to update.
     */
    limit?: number
  }

  /**
   * auth_user updateManyAndReturn
   */
  export type auth_userUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * The data used to update auth_users.
     */
    data: XOR<auth_userUpdateManyMutationInput, auth_userUncheckedUpdateManyInput>
    /**
     * Filter which auth_users to update
     */
    where?: auth_userWhereInput
    /**
     * Limit how many auth_users to update.
     */
    limit?: number
  }

  /**
   * auth_user upsert
   */
  export type auth_userUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * The filter to search for the auth_user to update in case it exists.
     */
    where: auth_userWhereUniqueInput
    /**
     * In case the auth_user found by the `where` argument doesn't exist, create a new auth_user with this data.
     */
    create: XOR<auth_userCreateInput, auth_userUncheckedCreateInput>
    /**
     * In case the auth_user was found with the provided `where` argument, update it with this data.
     */
    update: XOR<auth_userUpdateInput, auth_userUncheckedUpdateInput>
  }

  /**
   * auth_user delete
   */
  export type auth_userDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
    /**
     * Filter which auth_user to delete.
     */
    where: auth_userWhereUniqueInput
  }

  /**
   * auth_user deleteMany
   */
  export type auth_userDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which auth_users to delete
     */
    where?: auth_userWhereInput
    /**
     * Limit how many auth_users to delete.
     */
    limit?: number
  }

  /**
   * auth_user without action
   */
  export type auth_userDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the auth_user
     */
    select?: auth_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the auth_user
     */
    omit?: auth_userOmit<ExtArgs> | null
  }


  /**
   * Model SchoolClass
   */

  export type AggregateSchoolClass = {
    _count: SchoolClassCountAggregateOutputType | null
    _avg: SchoolClassAvgAggregateOutputType | null
    _sum: SchoolClassSumAggregateOutputType | null
    _min: SchoolClassMinAggregateOutputType | null
    _max: SchoolClassMaxAggregateOutputType | null
  }

  export type SchoolClassAvgAggregateOutputType = {
    id: number | null
  }

  export type SchoolClassSumAggregateOutputType = {
    id: bigint | null
  }

  export type SchoolClassMinAggregateOutputType = {
    id: bigint | null
    class_name: string | null
    section: string | null
  }

  export type SchoolClassMaxAggregateOutputType = {
    id: bigint | null
    class_name: string | null
    section: string | null
  }

  export type SchoolClassCountAggregateOutputType = {
    id: number
    class_name: number
    section: number
    _all: number
  }


  export type SchoolClassAvgAggregateInputType = {
    id?: true
  }

  export type SchoolClassSumAggregateInputType = {
    id?: true
  }

  export type SchoolClassMinAggregateInputType = {
    id?: true
    class_name?: true
    section?: true
  }

  export type SchoolClassMaxAggregateInputType = {
    id?: true
    class_name?: true
    section?: true
  }

  export type SchoolClassCountAggregateInputType = {
    id?: true
    class_name?: true
    section?: true
    _all?: true
  }

  export type SchoolClassAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SchoolClass to aggregate.
     */
    where?: SchoolClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolClasses to fetch.
     */
    orderBy?: SchoolClassOrderByWithRelationInput | SchoolClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SchoolClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SchoolClasses
    **/
    _count?: true | SchoolClassCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SchoolClassAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SchoolClassSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SchoolClassMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SchoolClassMaxAggregateInputType
  }

  export type GetSchoolClassAggregateType<T extends SchoolClassAggregateArgs> = {
        [P in keyof T & keyof AggregateSchoolClass]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSchoolClass[P]>
      : GetScalarType<T[P], AggregateSchoolClass[P]>
  }




  export type SchoolClassGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SchoolClassWhereInput
    orderBy?: SchoolClassOrderByWithAggregationInput | SchoolClassOrderByWithAggregationInput[]
    by: SchoolClassScalarFieldEnum[] | SchoolClassScalarFieldEnum
    having?: SchoolClassScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SchoolClassCountAggregateInputType | true
    _avg?: SchoolClassAvgAggregateInputType
    _sum?: SchoolClassSumAggregateInputType
    _min?: SchoolClassMinAggregateInputType
    _max?: SchoolClassMaxAggregateInputType
  }

  export type SchoolClassGroupByOutputType = {
    id: bigint
    class_name: string
    section: string
    _count: SchoolClassCountAggregateOutputType | null
    _avg: SchoolClassAvgAggregateOutputType | null
    _sum: SchoolClassSumAggregateOutputType | null
    _min: SchoolClassMinAggregateOutputType | null
    _max: SchoolClassMaxAggregateOutputType | null
  }

  type GetSchoolClassGroupByPayload<T extends SchoolClassGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SchoolClassGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SchoolClassGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SchoolClassGroupByOutputType[P]>
            : GetScalarType<T[P], SchoolClassGroupByOutputType[P]>
        }
      >
    >


  export type SchoolClassSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    class_name?: boolean
    section?: boolean
    students?: boolean | SchoolClass$studentsArgs<ExtArgs>
    exam_classes?: boolean | SchoolClass$exam_classesArgs<ExtArgs>
    _count?: boolean | SchoolClassCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["schoolClass"]>

  export type SchoolClassSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    class_name?: boolean
    section?: boolean
  }, ExtArgs["result"]["schoolClass"]>

  export type SchoolClassSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    class_name?: boolean
    section?: boolean
  }, ExtArgs["result"]["schoolClass"]>

  export type SchoolClassSelectScalar = {
    id?: boolean
    class_name?: boolean
    section?: boolean
  }

  export type SchoolClassOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "class_name" | "section", ExtArgs["result"]["schoolClass"]>
  export type SchoolClassInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    students?: boolean | SchoolClass$studentsArgs<ExtArgs>
    exam_classes?: boolean | SchoolClass$exam_classesArgs<ExtArgs>
    _count?: boolean | SchoolClassCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SchoolClassIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SchoolClassIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SchoolClassPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SchoolClass"
    objects: {
      students: Prisma.$StudentPayload<ExtArgs>[]
      exam_classes: Prisma.$ExamClassPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      class_name: string
      section: string
    }, ExtArgs["result"]["schoolClass"]>
    composites: {}
  }

  type SchoolClassGetPayload<S extends boolean | null | undefined | SchoolClassDefaultArgs> = $Result.GetResult<Prisma.$SchoolClassPayload, S>

  type SchoolClassCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SchoolClassFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SchoolClassCountAggregateInputType | true
    }

  export interface SchoolClassDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SchoolClass'], meta: { name: 'SchoolClass' } }
    /**
     * Find zero or one SchoolClass that matches the filter.
     * @param {SchoolClassFindUniqueArgs} args - Arguments to find a SchoolClass
     * @example
     * // Get one SchoolClass
     * const schoolClass = await prisma.schoolClass.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SchoolClassFindUniqueArgs>(args: SelectSubset<T, SchoolClassFindUniqueArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SchoolClass that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SchoolClassFindUniqueOrThrowArgs} args - Arguments to find a SchoolClass
     * @example
     * // Get one SchoolClass
     * const schoolClass = await prisma.schoolClass.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SchoolClassFindUniqueOrThrowArgs>(args: SelectSubset<T, SchoolClassFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SchoolClass that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassFindFirstArgs} args - Arguments to find a SchoolClass
     * @example
     * // Get one SchoolClass
     * const schoolClass = await prisma.schoolClass.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SchoolClassFindFirstArgs>(args?: SelectSubset<T, SchoolClassFindFirstArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SchoolClass that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassFindFirstOrThrowArgs} args - Arguments to find a SchoolClass
     * @example
     * // Get one SchoolClass
     * const schoolClass = await prisma.schoolClass.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SchoolClassFindFirstOrThrowArgs>(args?: SelectSubset<T, SchoolClassFindFirstOrThrowArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SchoolClasses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SchoolClasses
     * const schoolClasses = await prisma.schoolClass.findMany()
     * 
     * // Get first 10 SchoolClasses
     * const schoolClasses = await prisma.schoolClass.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const schoolClassWithIdOnly = await prisma.schoolClass.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SchoolClassFindManyArgs>(args?: SelectSubset<T, SchoolClassFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SchoolClass.
     * @param {SchoolClassCreateArgs} args - Arguments to create a SchoolClass.
     * @example
     * // Create one SchoolClass
     * const SchoolClass = await prisma.schoolClass.create({
     *   data: {
     *     // ... data to create a SchoolClass
     *   }
     * })
     * 
     */
    create<T extends SchoolClassCreateArgs>(args: SelectSubset<T, SchoolClassCreateArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SchoolClasses.
     * @param {SchoolClassCreateManyArgs} args - Arguments to create many SchoolClasses.
     * @example
     * // Create many SchoolClasses
     * const schoolClass = await prisma.schoolClass.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SchoolClassCreateManyArgs>(args?: SelectSubset<T, SchoolClassCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SchoolClasses and returns the data saved in the database.
     * @param {SchoolClassCreateManyAndReturnArgs} args - Arguments to create many SchoolClasses.
     * @example
     * // Create many SchoolClasses
     * const schoolClass = await prisma.schoolClass.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SchoolClasses and only return the `id`
     * const schoolClassWithIdOnly = await prisma.schoolClass.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SchoolClassCreateManyAndReturnArgs>(args?: SelectSubset<T, SchoolClassCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SchoolClass.
     * @param {SchoolClassDeleteArgs} args - Arguments to delete one SchoolClass.
     * @example
     * // Delete one SchoolClass
     * const SchoolClass = await prisma.schoolClass.delete({
     *   where: {
     *     // ... filter to delete one SchoolClass
     *   }
     * })
     * 
     */
    delete<T extends SchoolClassDeleteArgs>(args: SelectSubset<T, SchoolClassDeleteArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SchoolClass.
     * @param {SchoolClassUpdateArgs} args - Arguments to update one SchoolClass.
     * @example
     * // Update one SchoolClass
     * const schoolClass = await prisma.schoolClass.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SchoolClassUpdateArgs>(args: SelectSubset<T, SchoolClassUpdateArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SchoolClasses.
     * @param {SchoolClassDeleteManyArgs} args - Arguments to filter SchoolClasses to delete.
     * @example
     * // Delete a few SchoolClasses
     * const { count } = await prisma.schoolClass.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SchoolClassDeleteManyArgs>(args?: SelectSubset<T, SchoolClassDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SchoolClasses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SchoolClasses
     * const schoolClass = await prisma.schoolClass.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SchoolClassUpdateManyArgs>(args: SelectSubset<T, SchoolClassUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SchoolClasses and returns the data updated in the database.
     * @param {SchoolClassUpdateManyAndReturnArgs} args - Arguments to update many SchoolClasses.
     * @example
     * // Update many SchoolClasses
     * const schoolClass = await prisma.schoolClass.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SchoolClasses and only return the `id`
     * const schoolClassWithIdOnly = await prisma.schoolClass.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SchoolClassUpdateManyAndReturnArgs>(args: SelectSubset<T, SchoolClassUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SchoolClass.
     * @param {SchoolClassUpsertArgs} args - Arguments to update or create a SchoolClass.
     * @example
     * // Update or create a SchoolClass
     * const schoolClass = await prisma.schoolClass.upsert({
     *   create: {
     *     // ... data to create a SchoolClass
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SchoolClass we want to update
     *   }
     * })
     */
    upsert<T extends SchoolClassUpsertArgs>(args: SelectSubset<T, SchoolClassUpsertArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SchoolClasses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassCountArgs} args - Arguments to filter SchoolClasses to count.
     * @example
     * // Count the number of SchoolClasses
     * const count = await prisma.schoolClass.count({
     *   where: {
     *     // ... the filter for the SchoolClasses we want to count
     *   }
     * })
    **/
    count<T extends SchoolClassCountArgs>(
      args?: Subset<T, SchoolClassCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SchoolClassCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SchoolClass.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SchoolClassAggregateArgs>(args: Subset<T, SchoolClassAggregateArgs>): Prisma.PrismaPromise<GetSchoolClassAggregateType<T>>

    /**
     * Group by SchoolClass.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolClassGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SchoolClassGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SchoolClassGroupByArgs['orderBy'] }
        : { orderBy?: SchoolClassGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SchoolClassGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSchoolClassGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SchoolClass model
   */
  readonly fields: SchoolClassFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SchoolClass.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SchoolClassClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    students<T extends SchoolClass$studentsArgs<ExtArgs> = {}>(args?: Subset<T, SchoolClass$studentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    exam_classes<T extends SchoolClass$exam_classesArgs<ExtArgs> = {}>(args?: Subset<T, SchoolClass$exam_classesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SchoolClass model
   */
  interface SchoolClassFieldRefs {
    readonly id: FieldRef<"SchoolClass", 'BigInt'>
    readonly class_name: FieldRef<"SchoolClass", 'String'>
    readonly section: FieldRef<"SchoolClass", 'String'>
  }
    

  // Custom InputTypes
  /**
   * SchoolClass findUnique
   */
  export type SchoolClassFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * Filter, which SchoolClass to fetch.
     */
    where: SchoolClassWhereUniqueInput
  }

  /**
   * SchoolClass findUniqueOrThrow
   */
  export type SchoolClassFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * Filter, which SchoolClass to fetch.
     */
    where: SchoolClassWhereUniqueInput
  }

  /**
   * SchoolClass findFirst
   */
  export type SchoolClassFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * Filter, which SchoolClass to fetch.
     */
    where?: SchoolClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolClasses to fetch.
     */
    orderBy?: SchoolClassOrderByWithRelationInput | SchoolClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SchoolClasses.
     */
    cursor?: SchoolClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SchoolClasses.
     */
    distinct?: SchoolClassScalarFieldEnum | SchoolClassScalarFieldEnum[]
  }

  /**
   * SchoolClass findFirstOrThrow
   */
  export type SchoolClassFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * Filter, which SchoolClass to fetch.
     */
    where?: SchoolClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolClasses to fetch.
     */
    orderBy?: SchoolClassOrderByWithRelationInput | SchoolClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SchoolClasses.
     */
    cursor?: SchoolClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SchoolClasses.
     */
    distinct?: SchoolClassScalarFieldEnum | SchoolClassScalarFieldEnum[]
  }

  /**
   * SchoolClass findMany
   */
  export type SchoolClassFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * Filter, which SchoolClasses to fetch.
     */
    where?: SchoolClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolClasses to fetch.
     */
    orderBy?: SchoolClassOrderByWithRelationInput | SchoolClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SchoolClasses.
     */
    cursor?: SchoolClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SchoolClasses.
     */
    distinct?: SchoolClassScalarFieldEnum | SchoolClassScalarFieldEnum[]
  }

  /**
   * SchoolClass create
   */
  export type SchoolClassCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * The data needed to create a SchoolClass.
     */
    data: XOR<SchoolClassCreateInput, SchoolClassUncheckedCreateInput>
  }

  /**
   * SchoolClass createMany
   */
  export type SchoolClassCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SchoolClasses.
     */
    data: SchoolClassCreateManyInput | SchoolClassCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SchoolClass createManyAndReturn
   */
  export type SchoolClassCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * The data used to create many SchoolClasses.
     */
    data: SchoolClassCreateManyInput | SchoolClassCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SchoolClass update
   */
  export type SchoolClassUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * The data needed to update a SchoolClass.
     */
    data: XOR<SchoolClassUpdateInput, SchoolClassUncheckedUpdateInput>
    /**
     * Choose, which SchoolClass to update.
     */
    where: SchoolClassWhereUniqueInput
  }

  /**
   * SchoolClass updateMany
   */
  export type SchoolClassUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SchoolClasses.
     */
    data: XOR<SchoolClassUpdateManyMutationInput, SchoolClassUncheckedUpdateManyInput>
    /**
     * Filter which SchoolClasses to update
     */
    where?: SchoolClassWhereInput
    /**
     * Limit how many SchoolClasses to update.
     */
    limit?: number
  }

  /**
   * SchoolClass updateManyAndReturn
   */
  export type SchoolClassUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * The data used to update SchoolClasses.
     */
    data: XOR<SchoolClassUpdateManyMutationInput, SchoolClassUncheckedUpdateManyInput>
    /**
     * Filter which SchoolClasses to update
     */
    where?: SchoolClassWhereInput
    /**
     * Limit how many SchoolClasses to update.
     */
    limit?: number
  }

  /**
   * SchoolClass upsert
   */
  export type SchoolClassUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * The filter to search for the SchoolClass to update in case it exists.
     */
    where: SchoolClassWhereUniqueInput
    /**
     * In case the SchoolClass found by the `where` argument doesn't exist, create a new SchoolClass with this data.
     */
    create: XOR<SchoolClassCreateInput, SchoolClassUncheckedCreateInput>
    /**
     * In case the SchoolClass was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SchoolClassUpdateInput, SchoolClassUncheckedUpdateInput>
  }

  /**
   * SchoolClass delete
   */
  export type SchoolClassDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
    /**
     * Filter which SchoolClass to delete.
     */
    where: SchoolClassWhereUniqueInput
  }

  /**
   * SchoolClass deleteMany
   */
  export type SchoolClassDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SchoolClasses to delete
     */
    where?: SchoolClassWhereInput
    /**
     * Limit how many SchoolClasses to delete.
     */
    limit?: number
  }

  /**
   * SchoolClass.students
   */
  export type SchoolClass$studentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    cursor?: StudentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * SchoolClass.exam_classes
   */
  export type SchoolClass$exam_classesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    where?: ExamClassWhereInput
    orderBy?: ExamClassOrderByWithRelationInput | ExamClassOrderByWithRelationInput[]
    cursor?: ExamClassWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamClassScalarFieldEnum | ExamClassScalarFieldEnum[]
  }

  /**
   * SchoolClass without action
   */
  export type SchoolClassDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolClass
     */
    select?: SchoolClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SchoolClass
     */
    omit?: SchoolClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SchoolClassInclude<ExtArgs> | null
  }


  /**
   * Model Student
   */

  export type AggregateStudent = {
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  export type StudentAvgAggregateOutputType = {
    id: number | null
    school_class_id: number | null
  }

  export type StudentSumAggregateOutputType = {
    id: bigint | null
    school_class_id: bigint | null
  }

  export type StudentMinAggregateOutputType = {
    id: bigint | null
    name: string | null
    roll_number: string | null
    identification_mode: string | null
    school_class_id: bigint | null
  }

  export type StudentMaxAggregateOutputType = {
    id: bigint | null
    name: string | null
    roll_number: string | null
    identification_mode: string | null
    school_class_id: bigint | null
  }

  export type StudentCountAggregateOutputType = {
    id: number
    name: number
    roll_number: number
    identification_mode: number
    school_class_id: number
    _all: number
  }


  export type StudentAvgAggregateInputType = {
    id?: true
    school_class_id?: true
  }

  export type StudentSumAggregateInputType = {
    id?: true
    school_class_id?: true
  }

  export type StudentMinAggregateInputType = {
    id?: true
    name?: true
    roll_number?: true
    identification_mode?: true
    school_class_id?: true
  }

  export type StudentMaxAggregateInputType = {
    id?: true
    name?: true
    roll_number?: true
    identification_mode?: true
    school_class_id?: true
  }

  export type StudentCountAggregateInputType = {
    id?: true
    name?: true
    roll_number?: true
    identification_mode?: true
    school_class_id?: true
    _all?: true
  }

  export type StudentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Student to aggregate.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Students
    **/
    _count?: true | StudentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentMaxAggregateInputType
  }

  export type GetStudentAggregateType<T extends StudentAggregateArgs> = {
        [P in keyof T & keyof AggregateStudent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudent[P]>
      : GetScalarType<T[P], AggregateStudent[P]>
  }




  export type StudentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithAggregationInput | StudentOrderByWithAggregationInput[]
    by: StudentScalarFieldEnum[] | StudentScalarFieldEnum
    having?: StudentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentCountAggregateInputType | true
    _avg?: StudentAvgAggregateInputType
    _sum?: StudentSumAggregateInputType
    _min?: StudentMinAggregateInputType
    _max?: StudentMaxAggregateInputType
  }

  export type StudentGroupByOutputType = {
    id: bigint
    name: string | null
    roll_number: string
    identification_mode: string
    school_class_id: bigint
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  type GetStudentGroupByPayload<T extends StudentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentGroupByOutputType[P]>
            : GetScalarType<T[P], StudentGroupByOutputType[P]>
        }
      >
    >


  export type StudentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    roll_number?: boolean
    identification_mode?: boolean
    school_class_id?: boolean
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
    registrations?: boolean | Student$registrationsArgs<ExtArgs>
    allocations?: boolean | Student$allocationsArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    roll_number?: boolean
    identification_mode?: boolean
    school_class_id?: boolean
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    roll_number?: boolean
    identification_mode?: boolean
    school_class_id?: boolean
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectScalar = {
    id?: boolean
    name?: boolean
    roll_number?: boolean
    identification_mode?: boolean
    school_class_id?: boolean
  }

  export type StudentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "roll_number" | "identification_mode" | "school_class_id", ExtArgs["result"]["student"]>
  export type StudentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
    registrations?: boolean | Student$registrationsArgs<ExtArgs>
    allocations?: boolean | Student$allocationsArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StudentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }
  export type StudentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }

  export type $StudentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Student"
    objects: {
      school_class: Prisma.$SchoolClassPayload<ExtArgs>
      registrations: Prisma.$ExamRegistrationPayload<ExtArgs>[]
      allocations: Prisma.$AllocationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      name: string | null
      roll_number: string
      identification_mode: string
      school_class_id: bigint
    }, ExtArgs["result"]["student"]>
    composites: {}
  }

  type StudentGetPayload<S extends boolean | null | undefined | StudentDefaultArgs> = $Result.GetResult<Prisma.$StudentPayload, S>

  type StudentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<StudentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentCountAggregateInputType | true
    }

  export interface StudentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Student'], meta: { name: 'Student' } }
    /**
     * Find zero or one Student that matches the filter.
     * @param {StudentFindUniqueArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentFindUniqueArgs>(args: SelectSubset<T, StudentFindUniqueArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Student that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentFindUniqueOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentFindFirstArgs>(args?: SelectSubset<T, StudentFindFirstArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Student that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Students that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Students
     * const students = await prisma.student.findMany()
     * 
     * // Get first 10 Students
     * const students = await prisma.student.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentWithIdOnly = await prisma.student.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentFindManyArgs>(args?: SelectSubset<T, StudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Student.
     * @param {StudentCreateArgs} args - Arguments to create a Student.
     * @example
     * // Create one Student
     * const Student = await prisma.student.create({
     *   data: {
     *     // ... data to create a Student
     *   }
     * })
     * 
     */
    create<T extends StudentCreateArgs>(args: SelectSubset<T, StudentCreateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Students.
     * @param {StudentCreateManyArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentCreateManyArgs>(args?: SelectSubset<T, StudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Students and returns the data saved in the database.
     * @param {StudentCreateManyAndReturnArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Students and only return the `id`
     * const studentWithIdOnly = await prisma.student.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Student.
     * @param {StudentDeleteArgs} args - Arguments to delete one Student.
     * @example
     * // Delete one Student
     * const Student = await prisma.student.delete({
     *   where: {
     *     // ... filter to delete one Student
     *   }
     * })
     * 
     */
    delete<T extends StudentDeleteArgs>(args: SelectSubset<T, StudentDeleteArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Student.
     * @param {StudentUpdateArgs} args - Arguments to update one Student.
     * @example
     * // Update one Student
     * const student = await prisma.student.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentUpdateArgs>(args: SelectSubset<T, StudentUpdateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Students.
     * @param {StudentDeleteManyArgs} args - Arguments to filter Students to delete.
     * @example
     * // Delete a few Students
     * const { count } = await prisma.student.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentDeleteManyArgs>(args?: SelectSubset<T, StudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentUpdateManyArgs>(args: SelectSubset<T, StudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students and returns the data updated in the database.
     * @param {StudentUpdateManyAndReturnArgs} args - Arguments to update many Students.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Students and only return the `id`
     * const studentWithIdOnly = await prisma.student.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends StudentUpdateManyAndReturnArgs>(args: SelectSubset<T, StudentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Student.
     * @param {StudentUpsertArgs} args - Arguments to update or create a Student.
     * @example
     * // Update or create a Student
     * const student = await prisma.student.upsert({
     *   create: {
     *     // ... data to create a Student
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Student we want to update
     *   }
     * })
     */
    upsert<T extends StudentUpsertArgs>(args: SelectSubset<T, StudentUpsertArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentCountArgs} args - Arguments to filter Students to count.
     * @example
     * // Count the number of Students
     * const count = await prisma.student.count({
     *   where: {
     *     // ... the filter for the Students we want to count
     *   }
     * })
    **/
    count<T extends StudentCountArgs>(
      args?: Subset<T, StudentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentAggregateArgs>(args: Subset<T, StudentAggregateArgs>): Prisma.PrismaPromise<GetStudentAggregateType<T>>

    /**
     * Group by Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentGroupByArgs['orderBy'] }
        : { orderBy?: StudentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Student model
   */
  readonly fields: StudentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Student.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    school_class<T extends SchoolClassDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SchoolClassDefaultArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    registrations<T extends Student$registrationsArgs<ExtArgs> = {}>(args?: Subset<T, Student$registrationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    allocations<T extends Student$allocationsArgs<ExtArgs> = {}>(args?: Subset<T, Student$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Student model
   */
  interface StudentFieldRefs {
    readonly id: FieldRef<"Student", 'BigInt'>
    readonly name: FieldRef<"Student", 'String'>
    readonly roll_number: FieldRef<"Student", 'String'>
    readonly identification_mode: FieldRef<"Student", 'String'>
    readonly school_class_id: FieldRef<"Student", 'BigInt'>
  }
    

  // Custom InputTypes
  /**
   * Student findUnique
   */
  export type StudentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findUniqueOrThrow
   */
  export type StudentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findFirst
   */
  export type StudentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findFirstOrThrow
   */
  export type StudentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findMany
   */
  export type StudentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Students to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student create
   */
  export type StudentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to create a Student.
     */
    data: XOR<StudentCreateInput, StudentUncheckedCreateInput>
  }

  /**
   * Student createMany
   */
  export type StudentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Student createManyAndReturn
   */
  export type StudentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Student update
   */
  export type StudentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to update a Student.
     */
    data: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
    /**
     * Choose, which Student to update.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student updateMany
   */
  export type StudentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
  }

  /**
   * Student updateManyAndReturn
   */
  export type StudentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Student upsert
   */
  export type StudentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The filter to search for the Student to update in case it exists.
     */
    where: StudentWhereUniqueInput
    /**
     * In case the Student found by the `where` argument doesn't exist, create a new Student with this data.
     */
    create: XOR<StudentCreateInput, StudentUncheckedCreateInput>
    /**
     * In case the Student was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
  }

  /**
   * Student delete
   */
  export type StudentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter which Student to delete.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student deleteMany
   */
  export type StudentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Students to delete
     */
    where?: StudentWhereInput
    /**
     * Limit how many Students to delete.
     */
    limit?: number
  }

  /**
   * Student.registrations
   */
  export type Student$registrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    where?: ExamRegistrationWhereInput
    orderBy?: ExamRegistrationOrderByWithRelationInput | ExamRegistrationOrderByWithRelationInput[]
    cursor?: ExamRegistrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamRegistrationScalarFieldEnum | ExamRegistrationScalarFieldEnum[]
  }

  /**
   * Student.allocations
   */
  export type Student$allocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    where?: AllocationWhereInput
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    cursor?: AllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AllocationScalarFieldEnum | AllocationScalarFieldEnum[]
  }

  /**
   * Student without action
   */
  export type StudentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Student
     */
    omit?: StudentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
  }


  /**
   * Model Room
   */

  export type AggregateRoom = {
    _count: RoomCountAggregateOutputType | null
    _avg: RoomAvgAggregateOutputType | null
    _sum: RoomSumAggregateOutputType | null
    _min: RoomMinAggregateOutputType | null
    _max: RoomMaxAggregateOutputType | null
  }

  export type RoomAvgAggregateOutputType = {
    id: number | null
  }

  export type RoomSumAggregateOutputType = {
    id: bigint | null
  }

  export type RoomMinAggregateOutputType = {
    id: bigint | null
    room_name: string | null
  }

  export type RoomMaxAggregateOutputType = {
    id: bigint | null
    room_name: string | null
  }

  export type RoomCountAggregateOutputType = {
    id: number
    room_name: number
    _all: number
  }


  export type RoomAvgAggregateInputType = {
    id?: true
  }

  export type RoomSumAggregateInputType = {
    id?: true
  }

  export type RoomMinAggregateInputType = {
    id?: true
    room_name?: true
  }

  export type RoomMaxAggregateInputType = {
    id?: true
    room_name?: true
  }

  export type RoomCountAggregateInputType = {
    id?: true
    room_name?: true
    _all?: true
  }

  export type RoomAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Room to aggregate.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Rooms
    **/
    _count?: true | RoomCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoomAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoomSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoomMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoomMaxAggregateInputType
  }

  export type GetRoomAggregateType<T extends RoomAggregateArgs> = {
        [P in keyof T & keyof AggregateRoom]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoom[P]>
      : GetScalarType<T[P], AggregateRoom[P]>
  }




  export type RoomGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomWhereInput
    orderBy?: RoomOrderByWithAggregationInput | RoomOrderByWithAggregationInput[]
    by: RoomScalarFieldEnum[] | RoomScalarFieldEnum
    having?: RoomScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoomCountAggregateInputType | true
    _avg?: RoomAvgAggregateInputType
    _sum?: RoomSumAggregateInputType
    _min?: RoomMinAggregateInputType
    _max?: RoomMaxAggregateInputType
  }

  export type RoomGroupByOutputType = {
    id: bigint
    room_name: string
    _count: RoomCountAggregateOutputType | null
    _avg: RoomAvgAggregateOutputType | null
    _sum: RoomSumAggregateOutputType | null
    _min: RoomMinAggregateOutputType | null
    _max: RoomMaxAggregateOutputType | null
  }

  type GetRoomGroupByPayload<T extends RoomGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoomGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoomGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoomGroupByOutputType[P]>
            : GetScalarType<T[P], RoomGroupByOutputType[P]>
        }
      >
    >


  export type RoomSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    room_name?: boolean
    benches?: boolean | Room$benchesArgs<ExtArgs>
    _count?: boolean | RoomCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["room"]>

  export type RoomSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    room_name?: boolean
  }, ExtArgs["result"]["room"]>

  export type RoomSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    room_name?: boolean
  }, ExtArgs["result"]["room"]>

  export type RoomSelectScalar = {
    id?: boolean
    room_name?: boolean
  }

  export type RoomOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "room_name", ExtArgs["result"]["room"]>
  export type RoomInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    benches?: boolean | Room$benchesArgs<ExtArgs>
    _count?: boolean | RoomCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoomIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RoomIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RoomPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Room"
    objects: {
      benches: Prisma.$BenchPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      room_name: string
    }, ExtArgs["result"]["room"]>
    composites: {}
  }

  type RoomGetPayload<S extends boolean | null | undefined | RoomDefaultArgs> = $Result.GetResult<Prisma.$RoomPayload, S>

  type RoomCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoomCountAggregateInputType | true
    }

  export interface RoomDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Room'], meta: { name: 'Room' } }
    /**
     * Find zero or one Room that matches the filter.
     * @param {RoomFindUniqueArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoomFindUniqueArgs>(args: SelectSubset<T, RoomFindUniqueArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Room that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoomFindUniqueOrThrowArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoomFindUniqueOrThrowArgs>(args: SelectSubset<T, RoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Room that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomFindFirstArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoomFindFirstArgs>(args?: SelectSubset<T, RoomFindFirstArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Room that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomFindFirstOrThrowArgs} args - Arguments to find a Room
     * @example
     * // Get one Room
     * const room = await prisma.room.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoomFindFirstOrThrowArgs>(args?: SelectSubset<T, RoomFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rooms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rooms
     * const rooms = await prisma.room.findMany()
     * 
     * // Get first 10 Rooms
     * const rooms = await prisma.room.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roomWithIdOnly = await prisma.room.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoomFindManyArgs>(args?: SelectSubset<T, RoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Room.
     * @param {RoomCreateArgs} args - Arguments to create a Room.
     * @example
     * // Create one Room
     * const Room = await prisma.room.create({
     *   data: {
     *     // ... data to create a Room
     *   }
     * })
     * 
     */
    create<T extends RoomCreateArgs>(args: SelectSubset<T, RoomCreateArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rooms.
     * @param {RoomCreateManyArgs} args - Arguments to create many Rooms.
     * @example
     * // Create many Rooms
     * const room = await prisma.room.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoomCreateManyArgs>(args?: SelectSubset<T, RoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Rooms and returns the data saved in the database.
     * @param {RoomCreateManyAndReturnArgs} args - Arguments to create many Rooms.
     * @example
     * // Create many Rooms
     * const room = await prisma.room.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Rooms and only return the `id`
     * const roomWithIdOnly = await prisma.room.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoomCreateManyAndReturnArgs>(args?: SelectSubset<T, RoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Room.
     * @param {RoomDeleteArgs} args - Arguments to delete one Room.
     * @example
     * // Delete one Room
     * const Room = await prisma.room.delete({
     *   where: {
     *     // ... filter to delete one Room
     *   }
     * })
     * 
     */
    delete<T extends RoomDeleteArgs>(args: SelectSubset<T, RoomDeleteArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Room.
     * @param {RoomUpdateArgs} args - Arguments to update one Room.
     * @example
     * // Update one Room
     * const room = await prisma.room.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoomUpdateArgs>(args: SelectSubset<T, RoomUpdateArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rooms.
     * @param {RoomDeleteManyArgs} args - Arguments to filter Rooms to delete.
     * @example
     * // Delete a few Rooms
     * const { count } = await prisma.room.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoomDeleteManyArgs>(args?: SelectSubset<T, RoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rooms
     * const room = await prisma.room.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoomUpdateManyArgs>(args: SelectSubset<T, RoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rooms and returns the data updated in the database.
     * @param {RoomUpdateManyAndReturnArgs} args - Arguments to update many Rooms.
     * @example
     * // Update many Rooms
     * const room = await prisma.room.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Rooms and only return the `id`
     * const roomWithIdOnly = await prisma.room.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RoomUpdateManyAndReturnArgs>(args: SelectSubset<T, RoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Room.
     * @param {RoomUpsertArgs} args - Arguments to update or create a Room.
     * @example
     * // Update or create a Room
     * const room = await prisma.room.upsert({
     *   create: {
     *     // ... data to create a Room
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Room we want to update
     *   }
     * })
     */
    upsert<T extends RoomUpsertArgs>(args: SelectSubset<T, RoomUpsertArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomCountArgs} args - Arguments to filter Rooms to count.
     * @example
     * // Count the number of Rooms
     * const count = await prisma.room.count({
     *   where: {
     *     // ... the filter for the Rooms we want to count
     *   }
     * })
    **/
    count<T extends RoomCountArgs>(
      args?: Subset<T, RoomCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoomCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Room.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoomAggregateArgs>(args: Subset<T, RoomAggregateArgs>): Prisma.PrismaPromise<GetRoomAggregateType<T>>

    /**
     * Group by Room.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoomGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoomGroupByArgs['orderBy'] }
        : { orderBy?: RoomGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Room model
   */
  readonly fields: RoomFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Room.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoomClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    benches<T extends Room$benchesArgs<ExtArgs> = {}>(args?: Subset<T, Room$benchesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Room model
   */
  interface RoomFieldRefs {
    readonly id: FieldRef<"Room", 'BigInt'>
    readonly room_name: FieldRef<"Room", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Room findUnique
   */
  export type RoomFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room findUniqueOrThrow
   */
  export type RoomFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room findFirst
   */
  export type RoomFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rooms.
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rooms.
     */
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Room findFirstOrThrow
   */
  export type RoomFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Room to fetch.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rooms.
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rooms.
     */
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Room findMany
   */
  export type RoomFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter, which Rooms to fetch.
     */
    where?: RoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rooms to fetch.
     */
    orderBy?: RoomOrderByWithRelationInput | RoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Rooms.
     */
    cursor?: RoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rooms.
     */
    distinct?: RoomScalarFieldEnum | RoomScalarFieldEnum[]
  }

  /**
   * Room create
   */
  export type RoomCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * The data needed to create a Room.
     */
    data: XOR<RoomCreateInput, RoomUncheckedCreateInput>
  }

  /**
   * Room createMany
   */
  export type RoomCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rooms.
     */
    data: RoomCreateManyInput | RoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Room createManyAndReturn
   */
  export type RoomCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * The data used to create many Rooms.
     */
    data: RoomCreateManyInput | RoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Room update
   */
  export type RoomUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * The data needed to update a Room.
     */
    data: XOR<RoomUpdateInput, RoomUncheckedUpdateInput>
    /**
     * Choose, which Room to update.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room updateMany
   */
  export type RoomUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Rooms.
     */
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyInput>
    /**
     * Filter which Rooms to update
     */
    where?: RoomWhereInput
    /**
     * Limit how many Rooms to update.
     */
    limit?: number
  }

  /**
   * Room updateManyAndReturn
   */
  export type RoomUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * The data used to update Rooms.
     */
    data: XOR<RoomUpdateManyMutationInput, RoomUncheckedUpdateManyInput>
    /**
     * Filter which Rooms to update
     */
    where?: RoomWhereInput
    /**
     * Limit how many Rooms to update.
     */
    limit?: number
  }

  /**
   * Room upsert
   */
  export type RoomUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * The filter to search for the Room to update in case it exists.
     */
    where: RoomWhereUniqueInput
    /**
     * In case the Room found by the `where` argument doesn't exist, create a new Room with this data.
     */
    create: XOR<RoomCreateInput, RoomUncheckedCreateInput>
    /**
     * In case the Room was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoomUpdateInput, RoomUncheckedUpdateInput>
  }

  /**
   * Room delete
   */
  export type RoomDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
    /**
     * Filter which Room to delete.
     */
    where: RoomWhereUniqueInput
  }

  /**
   * Room deleteMany
   */
  export type RoomDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rooms to delete
     */
    where?: RoomWhereInput
    /**
     * Limit how many Rooms to delete.
     */
    limit?: number
  }

  /**
   * Room.benches
   */
  export type Room$benchesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    where?: BenchWhereInput
    orderBy?: BenchOrderByWithRelationInput | BenchOrderByWithRelationInput[]
    cursor?: BenchWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BenchScalarFieldEnum | BenchScalarFieldEnum[]
  }

  /**
   * Room without action
   */
  export type RoomDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Room
     */
    select?: RoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Room
     */
    omit?: RoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomInclude<ExtArgs> | null
  }


  /**
   * Model Bench
   */

  export type AggregateBench = {
    _count: BenchCountAggregateOutputType | null
    _avg: BenchAvgAggregateOutputType | null
    _sum: BenchSumAggregateOutputType | null
    _min: BenchMinAggregateOutputType | null
    _max: BenchMaxAggregateOutputType | null
  }

  export type BenchAvgAggregateOutputType = {
    id: number | null
    bench_number: number | null
    capacity: number | null
    room_id: number | null
  }

  export type BenchSumAggregateOutputType = {
    id: bigint | null
    bench_number: number | null
    capacity: number | null
    room_id: bigint | null
  }

  export type BenchMinAggregateOutputType = {
    id: bigint | null
    bench_number: number | null
    capacity: number | null
    room_id: bigint | null
  }

  export type BenchMaxAggregateOutputType = {
    id: bigint | null
    bench_number: number | null
    capacity: number | null
    room_id: bigint | null
  }

  export type BenchCountAggregateOutputType = {
    id: number
    bench_number: number
    capacity: number
    room_id: number
    _all: number
  }


  export type BenchAvgAggregateInputType = {
    id?: true
    bench_number?: true
    capacity?: true
    room_id?: true
  }

  export type BenchSumAggregateInputType = {
    id?: true
    bench_number?: true
    capacity?: true
    room_id?: true
  }

  export type BenchMinAggregateInputType = {
    id?: true
    bench_number?: true
    capacity?: true
    room_id?: true
  }

  export type BenchMaxAggregateInputType = {
    id?: true
    bench_number?: true
    capacity?: true
    room_id?: true
  }

  export type BenchCountAggregateInputType = {
    id?: true
    bench_number?: true
    capacity?: true
    room_id?: true
    _all?: true
  }

  export type BenchAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bench to aggregate.
     */
    where?: BenchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Benches to fetch.
     */
    orderBy?: BenchOrderByWithRelationInput | BenchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BenchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Benches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Benches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Benches
    **/
    _count?: true | BenchCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BenchAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BenchSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BenchMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BenchMaxAggregateInputType
  }

  export type GetBenchAggregateType<T extends BenchAggregateArgs> = {
        [P in keyof T & keyof AggregateBench]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBench[P]>
      : GetScalarType<T[P], AggregateBench[P]>
  }




  export type BenchGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BenchWhereInput
    orderBy?: BenchOrderByWithAggregationInput | BenchOrderByWithAggregationInput[]
    by: BenchScalarFieldEnum[] | BenchScalarFieldEnum
    having?: BenchScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BenchCountAggregateInputType | true
    _avg?: BenchAvgAggregateInputType
    _sum?: BenchSumAggregateInputType
    _min?: BenchMinAggregateInputType
    _max?: BenchMaxAggregateInputType
  }

  export type BenchGroupByOutputType = {
    id: bigint
    bench_number: number
    capacity: number
    room_id: bigint
    _count: BenchCountAggregateOutputType | null
    _avg: BenchAvgAggregateOutputType | null
    _sum: BenchSumAggregateOutputType | null
    _min: BenchMinAggregateOutputType | null
    _max: BenchMaxAggregateOutputType | null
  }

  type GetBenchGroupByPayload<T extends BenchGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BenchGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BenchGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BenchGroupByOutputType[P]>
            : GetScalarType<T[P], BenchGroupByOutputType[P]>
        }
      >
    >


  export type BenchSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bench_number?: boolean
    capacity?: boolean
    room_id?: boolean
    room?: boolean | RoomDefaultArgs<ExtArgs>
    allocations?: boolean | Bench$allocationsArgs<ExtArgs>
    bench_overrides?: boolean | Bench$bench_overridesArgs<ExtArgs>
    _count?: boolean | BenchCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bench"]>

  export type BenchSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bench_number?: boolean
    capacity?: boolean
    room_id?: boolean
    room?: boolean | RoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bench"]>

  export type BenchSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bench_number?: boolean
    capacity?: boolean
    room_id?: boolean
    room?: boolean | RoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["bench"]>

  export type BenchSelectScalar = {
    id?: boolean
    bench_number?: boolean
    capacity?: boolean
    room_id?: boolean
  }

  export type BenchOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "bench_number" | "capacity" | "room_id", ExtArgs["result"]["bench"]>
  export type BenchInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | RoomDefaultArgs<ExtArgs>
    allocations?: boolean | Bench$allocationsArgs<ExtArgs>
    bench_overrides?: boolean | Bench$bench_overridesArgs<ExtArgs>
    _count?: boolean | BenchCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type BenchIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | RoomDefaultArgs<ExtArgs>
  }
  export type BenchIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | RoomDefaultArgs<ExtArgs>
  }

  export type $BenchPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Bench"
    objects: {
      room: Prisma.$RoomPayload<ExtArgs>
      allocations: Prisma.$AllocationPayload<ExtArgs>[]
      bench_overrides: Prisma.$ExamBenchOverridePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      bench_number: number
      capacity: number
      room_id: bigint
    }, ExtArgs["result"]["bench"]>
    composites: {}
  }

  type BenchGetPayload<S extends boolean | null | undefined | BenchDefaultArgs> = $Result.GetResult<Prisma.$BenchPayload, S>

  type BenchCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BenchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BenchCountAggregateInputType | true
    }

  export interface BenchDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Bench'], meta: { name: 'Bench' } }
    /**
     * Find zero or one Bench that matches the filter.
     * @param {BenchFindUniqueArgs} args - Arguments to find a Bench
     * @example
     * // Get one Bench
     * const bench = await prisma.bench.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BenchFindUniqueArgs>(args: SelectSubset<T, BenchFindUniqueArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Bench that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BenchFindUniqueOrThrowArgs} args - Arguments to find a Bench
     * @example
     * // Get one Bench
     * const bench = await prisma.bench.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BenchFindUniqueOrThrowArgs>(args: SelectSubset<T, BenchFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bench that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchFindFirstArgs} args - Arguments to find a Bench
     * @example
     * // Get one Bench
     * const bench = await prisma.bench.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BenchFindFirstArgs>(args?: SelectSubset<T, BenchFindFirstArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Bench that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchFindFirstOrThrowArgs} args - Arguments to find a Bench
     * @example
     * // Get one Bench
     * const bench = await prisma.bench.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BenchFindFirstOrThrowArgs>(args?: SelectSubset<T, BenchFindFirstOrThrowArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Benches that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Benches
     * const benches = await prisma.bench.findMany()
     * 
     * // Get first 10 Benches
     * const benches = await prisma.bench.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const benchWithIdOnly = await prisma.bench.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BenchFindManyArgs>(args?: SelectSubset<T, BenchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Bench.
     * @param {BenchCreateArgs} args - Arguments to create a Bench.
     * @example
     * // Create one Bench
     * const Bench = await prisma.bench.create({
     *   data: {
     *     // ... data to create a Bench
     *   }
     * })
     * 
     */
    create<T extends BenchCreateArgs>(args: SelectSubset<T, BenchCreateArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Benches.
     * @param {BenchCreateManyArgs} args - Arguments to create many Benches.
     * @example
     * // Create many Benches
     * const bench = await prisma.bench.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BenchCreateManyArgs>(args?: SelectSubset<T, BenchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Benches and returns the data saved in the database.
     * @param {BenchCreateManyAndReturnArgs} args - Arguments to create many Benches.
     * @example
     * // Create many Benches
     * const bench = await prisma.bench.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Benches and only return the `id`
     * const benchWithIdOnly = await prisma.bench.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BenchCreateManyAndReturnArgs>(args?: SelectSubset<T, BenchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Bench.
     * @param {BenchDeleteArgs} args - Arguments to delete one Bench.
     * @example
     * // Delete one Bench
     * const Bench = await prisma.bench.delete({
     *   where: {
     *     // ... filter to delete one Bench
     *   }
     * })
     * 
     */
    delete<T extends BenchDeleteArgs>(args: SelectSubset<T, BenchDeleteArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Bench.
     * @param {BenchUpdateArgs} args - Arguments to update one Bench.
     * @example
     * // Update one Bench
     * const bench = await prisma.bench.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BenchUpdateArgs>(args: SelectSubset<T, BenchUpdateArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Benches.
     * @param {BenchDeleteManyArgs} args - Arguments to filter Benches to delete.
     * @example
     * // Delete a few Benches
     * const { count } = await prisma.bench.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BenchDeleteManyArgs>(args?: SelectSubset<T, BenchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Benches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Benches
     * const bench = await prisma.bench.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BenchUpdateManyArgs>(args: SelectSubset<T, BenchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Benches and returns the data updated in the database.
     * @param {BenchUpdateManyAndReturnArgs} args - Arguments to update many Benches.
     * @example
     * // Update many Benches
     * const bench = await prisma.bench.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Benches and only return the `id`
     * const benchWithIdOnly = await prisma.bench.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BenchUpdateManyAndReturnArgs>(args: SelectSubset<T, BenchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Bench.
     * @param {BenchUpsertArgs} args - Arguments to update or create a Bench.
     * @example
     * // Update or create a Bench
     * const bench = await prisma.bench.upsert({
     *   create: {
     *     // ... data to create a Bench
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Bench we want to update
     *   }
     * })
     */
    upsert<T extends BenchUpsertArgs>(args: SelectSubset<T, BenchUpsertArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Benches.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchCountArgs} args - Arguments to filter Benches to count.
     * @example
     * // Count the number of Benches
     * const count = await prisma.bench.count({
     *   where: {
     *     // ... the filter for the Benches we want to count
     *   }
     * })
    **/
    count<T extends BenchCountArgs>(
      args?: Subset<T, BenchCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BenchCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Bench.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BenchAggregateArgs>(args: Subset<T, BenchAggregateArgs>): Prisma.PrismaPromise<GetBenchAggregateType<T>>

    /**
     * Group by Bench.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BenchGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BenchGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BenchGroupByArgs['orderBy'] }
        : { orderBy?: BenchGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BenchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBenchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Bench model
   */
  readonly fields: BenchFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Bench.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BenchClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    room<T extends RoomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoomDefaultArgs<ExtArgs>>): Prisma__RoomClient<$Result.GetResult<Prisma.$RoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    allocations<T extends Bench$allocationsArgs<ExtArgs> = {}>(args?: Subset<T, Bench$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bench_overrides<T extends Bench$bench_overridesArgs<ExtArgs> = {}>(args?: Subset<T, Bench$bench_overridesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Bench model
   */
  interface BenchFieldRefs {
    readonly id: FieldRef<"Bench", 'BigInt'>
    readonly bench_number: FieldRef<"Bench", 'Int'>
    readonly capacity: FieldRef<"Bench", 'Int'>
    readonly room_id: FieldRef<"Bench", 'BigInt'>
  }
    

  // Custom InputTypes
  /**
   * Bench findUnique
   */
  export type BenchFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * Filter, which Bench to fetch.
     */
    where: BenchWhereUniqueInput
  }

  /**
   * Bench findUniqueOrThrow
   */
  export type BenchFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * Filter, which Bench to fetch.
     */
    where: BenchWhereUniqueInput
  }

  /**
   * Bench findFirst
   */
  export type BenchFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * Filter, which Bench to fetch.
     */
    where?: BenchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Benches to fetch.
     */
    orderBy?: BenchOrderByWithRelationInput | BenchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Benches.
     */
    cursor?: BenchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Benches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Benches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Benches.
     */
    distinct?: BenchScalarFieldEnum | BenchScalarFieldEnum[]
  }

  /**
   * Bench findFirstOrThrow
   */
  export type BenchFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * Filter, which Bench to fetch.
     */
    where?: BenchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Benches to fetch.
     */
    orderBy?: BenchOrderByWithRelationInput | BenchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Benches.
     */
    cursor?: BenchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Benches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Benches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Benches.
     */
    distinct?: BenchScalarFieldEnum | BenchScalarFieldEnum[]
  }

  /**
   * Bench findMany
   */
  export type BenchFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * Filter, which Benches to fetch.
     */
    where?: BenchWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Benches to fetch.
     */
    orderBy?: BenchOrderByWithRelationInput | BenchOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Benches.
     */
    cursor?: BenchWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Benches from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Benches.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Benches.
     */
    distinct?: BenchScalarFieldEnum | BenchScalarFieldEnum[]
  }

  /**
   * Bench create
   */
  export type BenchCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * The data needed to create a Bench.
     */
    data: XOR<BenchCreateInput, BenchUncheckedCreateInput>
  }

  /**
   * Bench createMany
   */
  export type BenchCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Benches.
     */
    data: BenchCreateManyInput | BenchCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Bench createManyAndReturn
   */
  export type BenchCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * The data used to create many Benches.
     */
    data: BenchCreateManyInput | BenchCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Bench update
   */
  export type BenchUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * The data needed to update a Bench.
     */
    data: XOR<BenchUpdateInput, BenchUncheckedUpdateInput>
    /**
     * Choose, which Bench to update.
     */
    where: BenchWhereUniqueInput
  }

  /**
   * Bench updateMany
   */
  export type BenchUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Benches.
     */
    data: XOR<BenchUpdateManyMutationInput, BenchUncheckedUpdateManyInput>
    /**
     * Filter which Benches to update
     */
    where?: BenchWhereInput
    /**
     * Limit how many Benches to update.
     */
    limit?: number
  }

  /**
   * Bench updateManyAndReturn
   */
  export type BenchUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * The data used to update Benches.
     */
    data: XOR<BenchUpdateManyMutationInput, BenchUncheckedUpdateManyInput>
    /**
     * Filter which Benches to update
     */
    where?: BenchWhereInput
    /**
     * Limit how many Benches to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Bench upsert
   */
  export type BenchUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * The filter to search for the Bench to update in case it exists.
     */
    where: BenchWhereUniqueInput
    /**
     * In case the Bench found by the `where` argument doesn't exist, create a new Bench with this data.
     */
    create: XOR<BenchCreateInput, BenchUncheckedCreateInput>
    /**
     * In case the Bench was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BenchUpdateInput, BenchUncheckedUpdateInput>
  }

  /**
   * Bench delete
   */
  export type BenchDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
    /**
     * Filter which Bench to delete.
     */
    where: BenchWhereUniqueInput
  }

  /**
   * Bench deleteMany
   */
  export type BenchDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Benches to delete
     */
    where?: BenchWhereInput
    /**
     * Limit how many Benches to delete.
     */
    limit?: number
  }

  /**
   * Bench.allocations
   */
  export type Bench$allocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    where?: AllocationWhereInput
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    cursor?: AllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AllocationScalarFieldEnum | AllocationScalarFieldEnum[]
  }

  /**
   * Bench.bench_overrides
   */
  export type Bench$bench_overridesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    where?: ExamBenchOverrideWhereInput
    orderBy?: ExamBenchOverrideOrderByWithRelationInput | ExamBenchOverrideOrderByWithRelationInput[]
    cursor?: ExamBenchOverrideWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamBenchOverrideScalarFieldEnum | ExamBenchOverrideScalarFieldEnum[]
  }

  /**
   * Bench without action
   */
  export type BenchDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Bench
     */
    select?: BenchSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Bench
     */
    omit?: BenchOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BenchInclude<ExtArgs> | null
  }


  /**
   * Model Exam
   */

  export type AggregateExam = {
    _count: ExamCountAggregateOutputType | null
    _avg: ExamAvgAggregateOutputType | null
    _sum: ExamSumAggregateOutputType | null
    _min: ExamMinAggregateOutputType | null
    _max: ExamMaxAggregateOutputType | null
  }

  export type ExamAvgAggregateOutputType = {
    id: number | null
  }

  export type ExamSumAggregateOutputType = {
    id: bigint | null
  }

  export type ExamMinAggregateOutputType = {
    id: bigint | null
    subject: string | null
    exam_date: Date | null
    start_time: Date | null
    end_time: Date | null
    session: string | null
  }

  export type ExamMaxAggregateOutputType = {
    id: bigint | null
    subject: string | null
    exam_date: Date | null
    start_time: Date | null
    end_time: Date | null
    session: string | null
  }

  export type ExamCountAggregateOutputType = {
    id: number
    subject: number
    exam_date: number
    start_time: number
    end_time: number
    session: number
    _all: number
  }


  export type ExamAvgAggregateInputType = {
    id?: true
  }

  export type ExamSumAggregateInputType = {
    id?: true
  }

  export type ExamMinAggregateInputType = {
    id?: true
    subject?: true
    exam_date?: true
    start_time?: true
    end_time?: true
    session?: true
  }

  export type ExamMaxAggregateInputType = {
    id?: true
    subject?: true
    exam_date?: true
    start_time?: true
    end_time?: true
    session?: true
  }

  export type ExamCountAggregateInputType = {
    id?: true
    subject?: true
    exam_date?: true
    start_time?: true
    end_time?: true
    session?: true
    _all?: true
  }

  export type ExamAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Exam to aggregate.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Exams
    **/
    _count?: true | ExamCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamMaxAggregateInputType
  }

  export type GetExamAggregateType<T extends ExamAggregateArgs> = {
        [P in keyof T & keyof AggregateExam]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExam[P]>
      : GetScalarType<T[P], AggregateExam[P]>
  }




  export type ExamGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamWhereInput
    orderBy?: ExamOrderByWithAggregationInput | ExamOrderByWithAggregationInput[]
    by: ExamScalarFieldEnum[] | ExamScalarFieldEnum
    having?: ExamScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamCountAggregateInputType | true
    _avg?: ExamAvgAggregateInputType
    _sum?: ExamSumAggregateInputType
    _min?: ExamMinAggregateInputType
    _max?: ExamMaxAggregateInputType
  }

  export type ExamGroupByOutputType = {
    id: bigint
    subject: string
    exam_date: Date
    start_time: Date
    end_time: Date
    session: string | null
    _count: ExamCountAggregateOutputType | null
    _avg: ExamAvgAggregateOutputType | null
    _sum: ExamSumAggregateOutputType | null
    _min: ExamMinAggregateOutputType | null
    _max: ExamMaxAggregateOutputType | null
  }

  type GetExamGroupByPayload<T extends ExamGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamGroupByOutputType[P]>
            : GetScalarType<T[P], ExamGroupByOutputType[P]>
        }
      >
    >


  export type ExamSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subject?: boolean
    exam_date?: boolean
    start_time?: boolean
    end_time?: boolean
    session?: boolean
    registrations?: boolean | Exam$registrationsArgs<ExtArgs>
    allocations?: boolean | Exam$allocationsArgs<ExtArgs>
    bench_overrides?: boolean | Exam$bench_overridesArgs<ExtArgs>
    exam_classes?: boolean | Exam$exam_classesArgs<ExtArgs>
    _count?: boolean | ExamCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exam"]>

  export type ExamSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subject?: boolean
    exam_date?: boolean
    start_time?: boolean
    end_time?: boolean
    session?: boolean
  }, ExtArgs["result"]["exam"]>

  export type ExamSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    subject?: boolean
    exam_date?: boolean
    start_time?: boolean
    end_time?: boolean
    session?: boolean
  }, ExtArgs["result"]["exam"]>

  export type ExamSelectScalar = {
    id?: boolean
    subject?: boolean
    exam_date?: boolean
    start_time?: boolean
    end_time?: boolean
    session?: boolean
  }

  export type ExamOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "subject" | "exam_date" | "start_time" | "end_time" | "session", ExtArgs["result"]["exam"]>
  export type ExamInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    registrations?: boolean | Exam$registrationsArgs<ExtArgs>
    allocations?: boolean | Exam$allocationsArgs<ExtArgs>
    bench_overrides?: boolean | Exam$bench_overridesArgs<ExtArgs>
    exam_classes?: boolean | Exam$exam_classesArgs<ExtArgs>
    _count?: boolean | ExamCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ExamIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ExamIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ExamPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Exam"
    objects: {
      registrations: Prisma.$ExamRegistrationPayload<ExtArgs>[]
      allocations: Prisma.$AllocationPayload<ExtArgs>[]
      bench_overrides: Prisma.$ExamBenchOverridePayload<ExtArgs>[]
      exam_classes: Prisma.$ExamClassPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      subject: string
      exam_date: Date
      start_time: Date
      end_time: Date
      session: string | null
    }, ExtArgs["result"]["exam"]>
    composites: {}
  }

  type ExamGetPayload<S extends boolean | null | undefined | ExamDefaultArgs> = $Result.GetResult<Prisma.$ExamPayload, S>

  type ExamCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExamCountAggregateInputType | true
    }

  export interface ExamDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Exam'], meta: { name: 'Exam' } }
    /**
     * Find zero or one Exam that matches the filter.
     * @param {ExamFindUniqueArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamFindUniqueArgs>(args: SelectSubset<T, ExamFindUniqueArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Exam that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExamFindUniqueOrThrowArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Exam that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamFindFirstArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamFindFirstArgs>(args?: SelectSubset<T, ExamFindFirstArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Exam that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamFindFirstOrThrowArgs} args - Arguments to find a Exam
     * @example
     * // Get one Exam
     * const exam = await prisma.exam.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Exams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Exams
     * const exams = await prisma.exam.findMany()
     * 
     * // Get first 10 Exams
     * const exams = await prisma.exam.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examWithIdOnly = await prisma.exam.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamFindManyArgs>(args?: SelectSubset<T, ExamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Exam.
     * @param {ExamCreateArgs} args - Arguments to create a Exam.
     * @example
     * // Create one Exam
     * const Exam = await prisma.exam.create({
     *   data: {
     *     // ... data to create a Exam
     *   }
     * })
     * 
     */
    create<T extends ExamCreateArgs>(args: SelectSubset<T, ExamCreateArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Exams.
     * @param {ExamCreateManyArgs} args - Arguments to create many Exams.
     * @example
     * // Create many Exams
     * const exam = await prisma.exam.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamCreateManyArgs>(args?: SelectSubset<T, ExamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Exams and returns the data saved in the database.
     * @param {ExamCreateManyAndReturnArgs} args - Arguments to create many Exams.
     * @example
     * // Create many Exams
     * const exam = await prisma.exam.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Exams and only return the `id`
     * const examWithIdOnly = await prisma.exam.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Exam.
     * @param {ExamDeleteArgs} args - Arguments to delete one Exam.
     * @example
     * // Delete one Exam
     * const Exam = await prisma.exam.delete({
     *   where: {
     *     // ... filter to delete one Exam
     *   }
     * })
     * 
     */
    delete<T extends ExamDeleteArgs>(args: SelectSubset<T, ExamDeleteArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Exam.
     * @param {ExamUpdateArgs} args - Arguments to update one Exam.
     * @example
     * // Update one Exam
     * const exam = await prisma.exam.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamUpdateArgs>(args: SelectSubset<T, ExamUpdateArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Exams.
     * @param {ExamDeleteManyArgs} args - Arguments to filter Exams to delete.
     * @example
     * // Delete a few Exams
     * const { count } = await prisma.exam.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamDeleteManyArgs>(args?: SelectSubset<T, ExamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Exams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Exams
     * const exam = await prisma.exam.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamUpdateManyArgs>(args: SelectSubset<T, ExamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Exams and returns the data updated in the database.
     * @param {ExamUpdateManyAndReturnArgs} args - Arguments to update many Exams.
     * @example
     * // Update many Exams
     * const exam = await prisma.exam.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Exams and only return the `id`
     * const examWithIdOnly = await prisma.exam.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExamUpdateManyAndReturnArgs>(args: SelectSubset<T, ExamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Exam.
     * @param {ExamUpsertArgs} args - Arguments to update or create a Exam.
     * @example
     * // Update or create a Exam
     * const exam = await prisma.exam.upsert({
     *   create: {
     *     // ... data to create a Exam
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Exam we want to update
     *   }
     * })
     */
    upsert<T extends ExamUpsertArgs>(args: SelectSubset<T, ExamUpsertArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Exams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamCountArgs} args - Arguments to filter Exams to count.
     * @example
     * // Count the number of Exams
     * const count = await prisma.exam.count({
     *   where: {
     *     // ... the filter for the Exams we want to count
     *   }
     * })
    **/
    count<T extends ExamCountArgs>(
      args?: Subset<T, ExamCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Exam.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamAggregateArgs>(args: Subset<T, ExamAggregateArgs>): Prisma.PrismaPromise<GetExamAggregateType<T>>

    /**
     * Group by Exam.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamGroupByArgs['orderBy'] }
        : { orderBy?: ExamGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Exam model
   */
  readonly fields: ExamFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Exam.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    registrations<T extends Exam$registrationsArgs<ExtArgs> = {}>(args?: Subset<T, Exam$registrationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    allocations<T extends Exam$allocationsArgs<ExtArgs> = {}>(args?: Subset<T, Exam$allocationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    bench_overrides<T extends Exam$bench_overridesArgs<ExtArgs> = {}>(args?: Subset<T, Exam$bench_overridesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    exam_classes<T extends Exam$exam_classesArgs<ExtArgs> = {}>(args?: Subset<T, Exam$exam_classesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Exam model
   */
  interface ExamFieldRefs {
    readonly id: FieldRef<"Exam", 'BigInt'>
    readonly subject: FieldRef<"Exam", 'String'>
    readonly exam_date: FieldRef<"Exam", 'DateTime'>
    readonly start_time: FieldRef<"Exam", 'DateTime'>
    readonly end_time: FieldRef<"Exam", 'DateTime'>
    readonly session: FieldRef<"Exam", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Exam findUnique
   */
  export type ExamFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam findUniqueOrThrow
   */
  export type ExamFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam findFirst
   */
  export type ExamFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Exams.
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exams.
     */
    distinct?: ExamScalarFieldEnum | ExamScalarFieldEnum[]
  }

  /**
   * Exam findFirstOrThrow
   */
  export type ExamFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exam to fetch.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Exams.
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exams.
     */
    distinct?: ExamScalarFieldEnum | ExamScalarFieldEnum[]
  }

  /**
   * Exam findMany
   */
  export type ExamFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter, which Exams to fetch.
     */
    where?: ExamWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Exams to fetch.
     */
    orderBy?: ExamOrderByWithRelationInput | ExamOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Exams.
     */
    cursor?: ExamWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Exams from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Exams.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Exams.
     */
    distinct?: ExamScalarFieldEnum | ExamScalarFieldEnum[]
  }

  /**
   * Exam create
   */
  export type ExamCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * The data needed to create a Exam.
     */
    data: XOR<ExamCreateInput, ExamUncheckedCreateInput>
  }

  /**
   * Exam createMany
   */
  export type ExamCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Exams.
     */
    data: ExamCreateManyInput | ExamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Exam createManyAndReturn
   */
  export type ExamCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * The data used to create many Exams.
     */
    data: ExamCreateManyInput | ExamCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Exam update
   */
  export type ExamUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * The data needed to update a Exam.
     */
    data: XOR<ExamUpdateInput, ExamUncheckedUpdateInput>
    /**
     * Choose, which Exam to update.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam updateMany
   */
  export type ExamUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Exams.
     */
    data: XOR<ExamUpdateManyMutationInput, ExamUncheckedUpdateManyInput>
    /**
     * Filter which Exams to update
     */
    where?: ExamWhereInput
    /**
     * Limit how many Exams to update.
     */
    limit?: number
  }

  /**
   * Exam updateManyAndReturn
   */
  export type ExamUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * The data used to update Exams.
     */
    data: XOR<ExamUpdateManyMutationInput, ExamUncheckedUpdateManyInput>
    /**
     * Filter which Exams to update
     */
    where?: ExamWhereInput
    /**
     * Limit how many Exams to update.
     */
    limit?: number
  }

  /**
   * Exam upsert
   */
  export type ExamUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * The filter to search for the Exam to update in case it exists.
     */
    where: ExamWhereUniqueInput
    /**
     * In case the Exam found by the `where` argument doesn't exist, create a new Exam with this data.
     */
    create: XOR<ExamCreateInput, ExamUncheckedCreateInput>
    /**
     * In case the Exam was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamUpdateInput, ExamUncheckedUpdateInput>
  }

  /**
   * Exam delete
   */
  export type ExamDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
    /**
     * Filter which Exam to delete.
     */
    where: ExamWhereUniqueInput
  }

  /**
   * Exam deleteMany
   */
  export type ExamDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Exams to delete
     */
    where?: ExamWhereInput
    /**
     * Limit how many Exams to delete.
     */
    limit?: number
  }

  /**
   * Exam.registrations
   */
  export type Exam$registrationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    where?: ExamRegistrationWhereInput
    orderBy?: ExamRegistrationOrderByWithRelationInput | ExamRegistrationOrderByWithRelationInput[]
    cursor?: ExamRegistrationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamRegistrationScalarFieldEnum | ExamRegistrationScalarFieldEnum[]
  }

  /**
   * Exam.allocations
   */
  export type Exam$allocationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    where?: AllocationWhereInput
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    cursor?: AllocationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AllocationScalarFieldEnum | AllocationScalarFieldEnum[]
  }

  /**
   * Exam.bench_overrides
   */
  export type Exam$bench_overridesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    where?: ExamBenchOverrideWhereInput
    orderBy?: ExamBenchOverrideOrderByWithRelationInput | ExamBenchOverrideOrderByWithRelationInput[]
    cursor?: ExamBenchOverrideWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamBenchOverrideScalarFieldEnum | ExamBenchOverrideScalarFieldEnum[]
  }

  /**
   * Exam.exam_classes
   */
  export type Exam$exam_classesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    where?: ExamClassWhereInput
    orderBy?: ExamClassOrderByWithRelationInput | ExamClassOrderByWithRelationInput[]
    cursor?: ExamClassWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExamClassScalarFieldEnum | ExamClassScalarFieldEnum[]
  }

  /**
   * Exam without action
   */
  export type ExamDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Exam
     */
    select?: ExamSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Exam
     */
    omit?: ExamOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamInclude<ExtArgs> | null
  }


  /**
   * Model ExamBenchOverride
   */

  export type AggregateExamBenchOverride = {
    _count: ExamBenchOverrideCountAggregateOutputType | null
    _avg: ExamBenchOverrideAvgAggregateOutputType | null
    _sum: ExamBenchOverrideSumAggregateOutputType | null
    _min: ExamBenchOverrideMinAggregateOutputType | null
    _max: ExamBenchOverrideMaxAggregateOutputType | null
  }

  export type ExamBenchOverrideAvgAggregateOutputType = {
    id: number | null
    exam_id: number | null
    bench_id: number | null
    override_capacity: number | null
  }

  export type ExamBenchOverrideSumAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    bench_id: bigint | null
    override_capacity: number | null
  }

  export type ExamBenchOverrideMinAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    bench_id: bigint | null
    override_capacity: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ExamBenchOverrideMaxAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    bench_id: bigint | null
    override_capacity: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type ExamBenchOverrideCountAggregateOutputType = {
    id: number
    exam_id: number
    bench_id: number
    override_capacity: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type ExamBenchOverrideAvgAggregateInputType = {
    id?: true
    exam_id?: true
    bench_id?: true
    override_capacity?: true
  }

  export type ExamBenchOverrideSumAggregateInputType = {
    id?: true
    exam_id?: true
    bench_id?: true
    override_capacity?: true
  }

  export type ExamBenchOverrideMinAggregateInputType = {
    id?: true
    exam_id?: true
    bench_id?: true
    override_capacity?: true
    created_at?: true
    updated_at?: true
  }

  export type ExamBenchOverrideMaxAggregateInputType = {
    id?: true
    exam_id?: true
    bench_id?: true
    override_capacity?: true
    created_at?: true
    updated_at?: true
  }

  export type ExamBenchOverrideCountAggregateInputType = {
    id?: true
    exam_id?: true
    bench_id?: true
    override_capacity?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type ExamBenchOverrideAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamBenchOverride to aggregate.
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamBenchOverrides to fetch.
     */
    orderBy?: ExamBenchOverrideOrderByWithRelationInput | ExamBenchOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamBenchOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamBenchOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamBenchOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExamBenchOverrides
    **/
    _count?: true | ExamBenchOverrideCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamBenchOverrideAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamBenchOverrideSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamBenchOverrideMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamBenchOverrideMaxAggregateInputType
  }

  export type GetExamBenchOverrideAggregateType<T extends ExamBenchOverrideAggregateArgs> = {
        [P in keyof T & keyof AggregateExamBenchOverride]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExamBenchOverride[P]>
      : GetScalarType<T[P], AggregateExamBenchOverride[P]>
  }




  export type ExamBenchOverrideGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamBenchOverrideWhereInput
    orderBy?: ExamBenchOverrideOrderByWithAggregationInput | ExamBenchOverrideOrderByWithAggregationInput[]
    by: ExamBenchOverrideScalarFieldEnum[] | ExamBenchOverrideScalarFieldEnum
    having?: ExamBenchOverrideScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamBenchOverrideCountAggregateInputType | true
    _avg?: ExamBenchOverrideAvgAggregateInputType
    _sum?: ExamBenchOverrideSumAggregateInputType
    _min?: ExamBenchOverrideMinAggregateInputType
    _max?: ExamBenchOverrideMaxAggregateInputType
  }

  export type ExamBenchOverrideGroupByOutputType = {
    id: bigint
    exam_id: bigint
    bench_id: bigint
    override_capacity: number
    created_at: Date
    updated_at: Date
    _count: ExamBenchOverrideCountAggregateOutputType | null
    _avg: ExamBenchOverrideAvgAggregateOutputType | null
    _sum: ExamBenchOverrideSumAggregateOutputType | null
    _min: ExamBenchOverrideMinAggregateOutputType | null
    _max: ExamBenchOverrideMaxAggregateOutputType | null
  }

  type GetExamBenchOverrideGroupByPayload<T extends ExamBenchOverrideGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamBenchOverrideGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamBenchOverrideGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamBenchOverrideGroupByOutputType[P]>
            : GetScalarType<T[P], ExamBenchOverrideGroupByOutputType[P]>
        }
      >
    >


  export type ExamBenchOverrideSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    bench_id?: boolean
    override_capacity?: boolean
    created_at?: boolean
    updated_at?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examBenchOverride"]>

  export type ExamBenchOverrideSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    bench_id?: boolean
    override_capacity?: boolean
    created_at?: boolean
    updated_at?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examBenchOverride"]>

  export type ExamBenchOverrideSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    bench_id?: boolean
    override_capacity?: boolean
    created_at?: boolean
    updated_at?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examBenchOverride"]>

  export type ExamBenchOverrideSelectScalar = {
    id?: boolean
    exam_id?: boolean
    bench_id?: boolean
    override_capacity?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type ExamBenchOverrideOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "exam_id" | "bench_id" | "override_capacity" | "created_at" | "updated_at", ExtArgs["result"]["examBenchOverride"]>
  export type ExamBenchOverrideInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }
  export type ExamBenchOverrideIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }
  export type ExamBenchOverrideIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }

  export type $ExamBenchOverridePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExamBenchOverride"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
      bench: Prisma.$BenchPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      exam_id: bigint
      bench_id: bigint
      override_capacity: number
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["examBenchOverride"]>
    composites: {}
  }

  type ExamBenchOverrideGetPayload<S extends boolean | null | undefined | ExamBenchOverrideDefaultArgs> = $Result.GetResult<Prisma.$ExamBenchOverridePayload, S>

  type ExamBenchOverrideCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExamBenchOverrideFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExamBenchOverrideCountAggregateInputType | true
    }

  export interface ExamBenchOverrideDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExamBenchOverride'], meta: { name: 'ExamBenchOverride' } }
    /**
     * Find zero or one ExamBenchOverride that matches the filter.
     * @param {ExamBenchOverrideFindUniqueArgs} args - Arguments to find a ExamBenchOverride
     * @example
     * // Get one ExamBenchOverride
     * const examBenchOverride = await prisma.examBenchOverride.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamBenchOverrideFindUniqueArgs>(args: SelectSubset<T, ExamBenchOverrideFindUniqueArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExamBenchOverride that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExamBenchOverrideFindUniqueOrThrowArgs} args - Arguments to find a ExamBenchOverride
     * @example
     * // Get one ExamBenchOverride
     * const examBenchOverride = await prisma.examBenchOverride.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamBenchOverrideFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamBenchOverrideFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExamBenchOverride that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideFindFirstArgs} args - Arguments to find a ExamBenchOverride
     * @example
     * // Get one ExamBenchOverride
     * const examBenchOverride = await prisma.examBenchOverride.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamBenchOverrideFindFirstArgs>(args?: SelectSubset<T, ExamBenchOverrideFindFirstArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExamBenchOverride that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideFindFirstOrThrowArgs} args - Arguments to find a ExamBenchOverride
     * @example
     * // Get one ExamBenchOverride
     * const examBenchOverride = await prisma.examBenchOverride.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamBenchOverrideFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamBenchOverrideFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExamBenchOverrides that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExamBenchOverrides
     * const examBenchOverrides = await prisma.examBenchOverride.findMany()
     * 
     * // Get first 10 ExamBenchOverrides
     * const examBenchOverrides = await prisma.examBenchOverride.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examBenchOverrideWithIdOnly = await prisma.examBenchOverride.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamBenchOverrideFindManyArgs>(args?: SelectSubset<T, ExamBenchOverrideFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExamBenchOverride.
     * @param {ExamBenchOverrideCreateArgs} args - Arguments to create a ExamBenchOverride.
     * @example
     * // Create one ExamBenchOverride
     * const ExamBenchOverride = await prisma.examBenchOverride.create({
     *   data: {
     *     // ... data to create a ExamBenchOverride
     *   }
     * })
     * 
     */
    create<T extends ExamBenchOverrideCreateArgs>(args: SelectSubset<T, ExamBenchOverrideCreateArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExamBenchOverrides.
     * @param {ExamBenchOverrideCreateManyArgs} args - Arguments to create many ExamBenchOverrides.
     * @example
     * // Create many ExamBenchOverrides
     * const examBenchOverride = await prisma.examBenchOverride.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamBenchOverrideCreateManyArgs>(args?: SelectSubset<T, ExamBenchOverrideCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExamBenchOverrides and returns the data saved in the database.
     * @param {ExamBenchOverrideCreateManyAndReturnArgs} args - Arguments to create many ExamBenchOverrides.
     * @example
     * // Create many ExamBenchOverrides
     * const examBenchOverride = await prisma.examBenchOverride.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExamBenchOverrides and only return the `id`
     * const examBenchOverrideWithIdOnly = await prisma.examBenchOverride.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamBenchOverrideCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamBenchOverrideCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExamBenchOverride.
     * @param {ExamBenchOverrideDeleteArgs} args - Arguments to delete one ExamBenchOverride.
     * @example
     * // Delete one ExamBenchOverride
     * const ExamBenchOverride = await prisma.examBenchOverride.delete({
     *   where: {
     *     // ... filter to delete one ExamBenchOverride
     *   }
     * })
     * 
     */
    delete<T extends ExamBenchOverrideDeleteArgs>(args: SelectSubset<T, ExamBenchOverrideDeleteArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExamBenchOverride.
     * @param {ExamBenchOverrideUpdateArgs} args - Arguments to update one ExamBenchOverride.
     * @example
     * // Update one ExamBenchOverride
     * const examBenchOverride = await prisma.examBenchOverride.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamBenchOverrideUpdateArgs>(args: SelectSubset<T, ExamBenchOverrideUpdateArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExamBenchOverrides.
     * @param {ExamBenchOverrideDeleteManyArgs} args - Arguments to filter ExamBenchOverrides to delete.
     * @example
     * // Delete a few ExamBenchOverrides
     * const { count } = await prisma.examBenchOverride.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamBenchOverrideDeleteManyArgs>(args?: SelectSubset<T, ExamBenchOverrideDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamBenchOverrides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExamBenchOverrides
     * const examBenchOverride = await prisma.examBenchOverride.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamBenchOverrideUpdateManyArgs>(args: SelectSubset<T, ExamBenchOverrideUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamBenchOverrides and returns the data updated in the database.
     * @param {ExamBenchOverrideUpdateManyAndReturnArgs} args - Arguments to update many ExamBenchOverrides.
     * @example
     * // Update many ExamBenchOverrides
     * const examBenchOverride = await prisma.examBenchOverride.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExamBenchOverrides and only return the `id`
     * const examBenchOverrideWithIdOnly = await prisma.examBenchOverride.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExamBenchOverrideUpdateManyAndReturnArgs>(args: SelectSubset<T, ExamBenchOverrideUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExamBenchOverride.
     * @param {ExamBenchOverrideUpsertArgs} args - Arguments to update or create a ExamBenchOverride.
     * @example
     * // Update or create a ExamBenchOverride
     * const examBenchOverride = await prisma.examBenchOverride.upsert({
     *   create: {
     *     // ... data to create a ExamBenchOverride
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExamBenchOverride we want to update
     *   }
     * })
     */
    upsert<T extends ExamBenchOverrideUpsertArgs>(args: SelectSubset<T, ExamBenchOverrideUpsertArgs<ExtArgs>>): Prisma__ExamBenchOverrideClient<$Result.GetResult<Prisma.$ExamBenchOverridePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExamBenchOverrides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideCountArgs} args - Arguments to filter ExamBenchOverrides to count.
     * @example
     * // Count the number of ExamBenchOverrides
     * const count = await prisma.examBenchOverride.count({
     *   where: {
     *     // ... the filter for the ExamBenchOverrides we want to count
     *   }
     * })
    **/
    count<T extends ExamBenchOverrideCountArgs>(
      args?: Subset<T, ExamBenchOverrideCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamBenchOverrideCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExamBenchOverride.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamBenchOverrideAggregateArgs>(args: Subset<T, ExamBenchOverrideAggregateArgs>): Prisma.PrismaPromise<GetExamBenchOverrideAggregateType<T>>

    /**
     * Group by ExamBenchOverride.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamBenchOverrideGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamBenchOverrideGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamBenchOverrideGroupByArgs['orderBy'] }
        : { orderBy?: ExamBenchOverrideGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamBenchOverrideGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamBenchOverrideGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExamBenchOverride model
   */
  readonly fields: ExamBenchOverrideFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExamBenchOverride.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamBenchOverrideClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bench<T extends BenchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BenchDefaultArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExamBenchOverride model
   */
  interface ExamBenchOverrideFieldRefs {
    readonly id: FieldRef<"ExamBenchOverride", 'BigInt'>
    readonly exam_id: FieldRef<"ExamBenchOverride", 'BigInt'>
    readonly bench_id: FieldRef<"ExamBenchOverride", 'BigInt'>
    readonly override_capacity: FieldRef<"ExamBenchOverride", 'Int'>
    readonly created_at: FieldRef<"ExamBenchOverride", 'DateTime'>
    readonly updated_at: FieldRef<"ExamBenchOverride", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExamBenchOverride findUnique
   */
  export type ExamBenchOverrideFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * Filter, which ExamBenchOverride to fetch.
     */
    where: ExamBenchOverrideWhereUniqueInput
  }

  /**
   * ExamBenchOverride findUniqueOrThrow
   */
  export type ExamBenchOverrideFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * Filter, which ExamBenchOverride to fetch.
     */
    where: ExamBenchOverrideWhereUniqueInput
  }

  /**
   * ExamBenchOverride findFirst
   */
  export type ExamBenchOverrideFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * Filter, which ExamBenchOverride to fetch.
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamBenchOverrides to fetch.
     */
    orderBy?: ExamBenchOverrideOrderByWithRelationInput | ExamBenchOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamBenchOverrides.
     */
    cursor?: ExamBenchOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamBenchOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamBenchOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamBenchOverrides.
     */
    distinct?: ExamBenchOverrideScalarFieldEnum | ExamBenchOverrideScalarFieldEnum[]
  }

  /**
   * ExamBenchOverride findFirstOrThrow
   */
  export type ExamBenchOverrideFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * Filter, which ExamBenchOverride to fetch.
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamBenchOverrides to fetch.
     */
    orderBy?: ExamBenchOverrideOrderByWithRelationInput | ExamBenchOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamBenchOverrides.
     */
    cursor?: ExamBenchOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamBenchOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamBenchOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamBenchOverrides.
     */
    distinct?: ExamBenchOverrideScalarFieldEnum | ExamBenchOverrideScalarFieldEnum[]
  }

  /**
   * ExamBenchOverride findMany
   */
  export type ExamBenchOverrideFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * Filter, which ExamBenchOverrides to fetch.
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamBenchOverrides to fetch.
     */
    orderBy?: ExamBenchOverrideOrderByWithRelationInput | ExamBenchOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExamBenchOverrides.
     */
    cursor?: ExamBenchOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamBenchOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamBenchOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamBenchOverrides.
     */
    distinct?: ExamBenchOverrideScalarFieldEnum | ExamBenchOverrideScalarFieldEnum[]
  }

  /**
   * ExamBenchOverride create
   */
  export type ExamBenchOverrideCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * The data needed to create a ExamBenchOverride.
     */
    data: XOR<ExamBenchOverrideCreateInput, ExamBenchOverrideUncheckedCreateInput>
  }

  /**
   * ExamBenchOverride createMany
   */
  export type ExamBenchOverrideCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExamBenchOverrides.
     */
    data: ExamBenchOverrideCreateManyInput | ExamBenchOverrideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExamBenchOverride createManyAndReturn
   */
  export type ExamBenchOverrideCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * The data used to create many ExamBenchOverrides.
     */
    data: ExamBenchOverrideCreateManyInput | ExamBenchOverrideCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamBenchOverride update
   */
  export type ExamBenchOverrideUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * The data needed to update a ExamBenchOverride.
     */
    data: XOR<ExamBenchOverrideUpdateInput, ExamBenchOverrideUncheckedUpdateInput>
    /**
     * Choose, which ExamBenchOverride to update.
     */
    where: ExamBenchOverrideWhereUniqueInput
  }

  /**
   * ExamBenchOverride updateMany
   */
  export type ExamBenchOverrideUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExamBenchOverrides.
     */
    data: XOR<ExamBenchOverrideUpdateManyMutationInput, ExamBenchOverrideUncheckedUpdateManyInput>
    /**
     * Filter which ExamBenchOverrides to update
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * Limit how many ExamBenchOverrides to update.
     */
    limit?: number
  }

  /**
   * ExamBenchOverride updateManyAndReturn
   */
  export type ExamBenchOverrideUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * The data used to update ExamBenchOverrides.
     */
    data: XOR<ExamBenchOverrideUpdateManyMutationInput, ExamBenchOverrideUncheckedUpdateManyInput>
    /**
     * Filter which ExamBenchOverrides to update
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * Limit how many ExamBenchOverrides to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamBenchOverride upsert
   */
  export type ExamBenchOverrideUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * The filter to search for the ExamBenchOverride to update in case it exists.
     */
    where: ExamBenchOverrideWhereUniqueInput
    /**
     * In case the ExamBenchOverride found by the `where` argument doesn't exist, create a new ExamBenchOverride with this data.
     */
    create: XOR<ExamBenchOverrideCreateInput, ExamBenchOverrideUncheckedCreateInput>
    /**
     * In case the ExamBenchOverride was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamBenchOverrideUpdateInput, ExamBenchOverrideUncheckedUpdateInput>
  }

  /**
   * ExamBenchOverride delete
   */
  export type ExamBenchOverrideDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
    /**
     * Filter which ExamBenchOverride to delete.
     */
    where: ExamBenchOverrideWhereUniqueInput
  }

  /**
   * ExamBenchOverride deleteMany
   */
  export type ExamBenchOverrideDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamBenchOverrides to delete
     */
    where?: ExamBenchOverrideWhereInput
    /**
     * Limit how many ExamBenchOverrides to delete.
     */
    limit?: number
  }

  /**
   * ExamBenchOverride without action
   */
  export type ExamBenchOverrideDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamBenchOverride
     */
    select?: ExamBenchOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamBenchOverride
     */
    omit?: ExamBenchOverrideOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamBenchOverrideInclude<ExtArgs> | null
  }


  /**
   * Model ExamClass
   */

  export type AggregateExamClass = {
    _count: ExamClassCountAggregateOutputType | null
    _avg: ExamClassAvgAggregateOutputType | null
    _sum: ExamClassSumAggregateOutputType | null
    _min: ExamClassMinAggregateOutputType | null
    _max: ExamClassMaxAggregateOutputType | null
  }

  export type ExamClassAvgAggregateOutputType = {
    id: number | null
    exam_id: number | null
    school_class_id: number | null
  }

  export type ExamClassSumAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    school_class_id: bigint | null
  }

  export type ExamClassMinAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    school_class_id: bigint | null
  }

  export type ExamClassMaxAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    school_class_id: bigint | null
  }

  export type ExamClassCountAggregateOutputType = {
    id: number
    exam_id: number
    school_class_id: number
    _all: number
  }


  export type ExamClassAvgAggregateInputType = {
    id?: true
    exam_id?: true
    school_class_id?: true
  }

  export type ExamClassSumAggregateInputType = {
    id?: true
    exam_id?: true
    school_class_id?: true
  }

  export type ExamClassMinAggregateInputType = {
    id?: true
    exam_id?: true
    school_class_id?: true
  }

  export type ExamClassMaxAggregateInputType = {
    id?: true
    exam_id?: true
    school_class_id?: true
  }

  export type ExamClassCountAggregateInputType = {
    id?: true
    exam_id?: true
    school_class_id?: true
    _all?: true
  }

  export type ExamClassAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamClass to aggregate.
     */
    where?: ExamClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamClasses to fetch.
     */
    orderBy?: ExamClassOrderByWithRelationInput | ExamClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExamClasses
    **/
    _count?: true | ExamClassCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamClassAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamClassSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamClassMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamClassMaxAggregateInputType
  }

  export type GetExamClassAggregateType<T extends ExamClassAggregateArgs> = {
        [P in keyof T & keyof AggregateExamClass]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExamClass[P]>
      : GetScalarType<T[P], AggregateExamClass[P]>
  }




  export type ExamClassGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamClassWhereInput
    orderBy?: ExamClassOrderByWithAggregationInput | ExamClassOrderByWithAggregationInput[]
    by: ExamClassScalarFieldEnum[] | ExamClassScalarFieldEnum
    having?: ExamClassScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamClassCountAggregateInputType | true
    _avg?: ExamClassAvgAggregateInputType
    _sum?: ExamClassSumAggregateInputType
    _min?: ExamClassMinAggregateInputType
    _max?: ExamClassMaxAggregateInputType
  }

  export type ExamClassGroupByOutputType = {
    id: bigint
    exam_id: bigint
    school_class_id: bigint
    _count: ExamClassCountAggregateOutputType | null
    _avg: ExamClassAvgAggregateOutputType | null
    _sum: ExamClassSumAggregateOutputType | null
    _min: ExamClassMinAggregateOutputType | null
    _max: ExamClassMaxAggregateOutputType | null
  }

  type GetExamClassGroupByPayload<T extends ExamClassGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamClassGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamClassGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamClassGroupByOutputType[P]>
            : GetScalarType<T[P], ExamClassGroupByOutputType[P]>
        }
      >
    >


  export type ExamClassSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    school_class_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examClass"]>

  export type ExamClassSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    school_class_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examClass"]>

  export type ExamClassSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    school_class_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examClass"]>

  export type ExamClassSelectScalar = {
    id?: boolean
    exam_id?: boolean
    school_class_id?: boolean
  }

  export type ExamClassOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "exam_id" | "school_class_id", ExtArgs["result"]["examClass"]>
  export type ExamClassInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }
  export type ExamClassIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }
  export type ExamClassIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    school_class?: boolean | SchoolClassDefaultArgs<ExtArgs>
  }

  export type $ExamClassPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExamClass"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
      school_class: Prisma.$SchoolClassPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      exam_id: bigint
      school_class_id: bigint
    }, ExtArgs["result"]["examClass"]>
    composites: {}
  }

  type ExamClassGetPayload<S extends boolean | null | undefined | ExamClassDefaultArgs> = $Result.GetResult<Prisma.$ExamClassPayload, S>

  type ExamClassCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExamClassFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExamClassCountAggregateInputType | true
    }

  export interface ExamClassDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExamClass'], meta: { name: 'ExamClass' } }
    /**
     * Find zero or one ExamClass that matches the filter.
     * @param {ExamClassFindUniqueArgs} args - Arguments to find a ExamClass
     * @example
     * // Get one ExamClass
     * const examClass = await prisma.examClass.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamClassFindUniqueArgs>(args: SelectSubset<T, ExamClassFindUniqueArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExamClass that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExamClassFindUniqueOrThrowArgs} args - Arguments to find a ExamClass
     * @example
     * // Get one ExamClass
     * const examClass = await prisma.examClass.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamClassFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamClassFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExamClass that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassFindFirstArgs} args - Arguments to find a ExamClass
     * @example
     * // Get one ExamClass
     * const examClass = await prisma.examClass.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamClassFindFirstArgs>(args?: SelectSubset<T, ExamClassFindFirstArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExamClass that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassFindFirstOrThrowArgs} args - Arguments to find a ExamClass
     * @example
     * // Get one ExamClass
     * const examClass = await prisma.examClass.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamClassFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamClassFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExamClasses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExamClasses
     * const examClasses = await prisma.examClass.findMany()
     * 
     * // Get first 10 ExamClasses
     * const examClasses = await prisma.examClass.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examClassWithIdOnly = await prisma.examClass.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamClassFindManyArgs>(args?: SelectSubset<T, ExamClassFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExamClass.
     * @param {ExamClassCreateArgs} args - Arguments to create a ExamClass.
     * @example
     * // Create one ExamClass
     * const ExamClass = await prisma.examClass.create({
     *   data: {
     *     // ... data to create a ExamClass
     *   }
     * })
     * 
     */
    create<T extends ExamClassCreateArgs>(args: SelectSubset<T, ExamClassCreateArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExamClasses.
     * @param {ExamClassCreateManyArgs} args - Arguments to create many ExamClasses.
     * @example
     * // Create many ExamClasses
     * const examClass = await prisma.examClass.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamClassCreateManyArgs>(args?: SelectSubset<T, ExamClassCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExamClasses and returns the data saved in the database.
     * @param {ExamClassCreateManyAndReturnArgs} args - Arguments to create many ExamClasses.
     * @example
     * // Create many ExamClasses
     * const examClass = await prisma.examClass.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExamClasses and only return the `id`
     * const examClassWithIdOnly = await prisma.examClass.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamClassCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamClassCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExamClass.
     * @param {ExamClassDeleteArgs} args - Arguments to delete one ExamClass.
     * @example
     * // Delete one ExamClass
     * const ExamClass = await prisma.examClass.delete({
     *   where: {
     *     // ... filter to delete one ExamClass
     *   }
     * })
     * 
     */
    delete<T extends ExamClassDeleteArgs>(args: SelectSubset<T, ExamClassDeleteArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExamClass.
     * @param {ExamClassUpdateArgs} args - Arguments to update one ExamClass.
     * @example
     * // Update one ExamClass
     * const examClass = await prisma.examClass.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamClassUpdateArgs>(args: SelectSubset<T, ExamClassUpdateArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExamClasses.
     * @param {ExamClassDeleteManyArgs} args - Arguments to filter ExamClasses to delete.
     * @example
     * // Delete a few ExamClasses
     * const { count } = await prisma.examClass.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamClassDeleteManyArgs>(args?: SelectSubset<T, ExamClassDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamClasses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExamClasses
     * const examClass = await prisma.examClass.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamClassUpdateManyArgs>(args: SelectSubset<T, ExamClassUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamClasses and returns the data updated in the database.
     * @param {ExamClassUpdateManyAndReturnArgs} args - Arguments to update many ExamClasses.
     * @example
     * // Update many ExamClasses
     * const examClass = await prisma.examClass.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExamClasses and only return the `id`
     * const examClassWithIdOnly = await prisma.examClass.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExamClassUpdateManyAndReturnArgs>(args: SelectSubset<T, ExamClassUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExamClass.
     * @param {ExamClassUpsertArgs} args - Arguments to update or create a ExamClass.
     * @example
     * // Update or create a ExamClass
     * const examClass = await prisma.examClass.upsert({
     *   create: {
     *     // ... data to create a ExamClass
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExamClass we want to update
     *   }
     * })
     */
    upsert<T extends ExamClassUpsertArgs>(args: SelectSubset<T, ExamClassUpsertArgs<ExtArgs>>): Prisma__ExamClassClient<$Result.GetResult<Prisma.$ExamClassPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExamClasses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassCountArgs} args - Arguments to filter ExamClasses to count.
     * @example
     * // Count the number of ExamClasses
     * const count = await prisma.examClass.count({
     *   where: {
     *     // ... the filter for the ExamClasses we want to count
     *   }
     * })
    **/
    count<T extends ExamClassCountArgs>(
      args?: Subset<T, ExamClassCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamClassCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExamClass.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamClassAggregateArgs>(args: Subset<T, ExamClassAggregateArgs>): Prisma.PrismaPromise<GetExamClassAggregateType<T>>

    /**
     * Group by ExamClass.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamClassGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamClassGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamClassGroupByArgs['orderBy'] }
        : { orderBy?: ExamClassGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamClassGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamClassGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExamClass model
   */
  readonly fields: ExamClassFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExamClass.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamClassClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    school_class<T extends SchoolClassDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SchoolClassDefaultArgs<ExtArgs>>): Prisma__SchoolClassClient<$Result.GetResult<Prisma.$SchoolClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExamClass model
   */
  interface ExamClassFieldRefs {
    readonly id: FieldRef<"ExamClass", 'BigInt'>
    readonly exam_id: FieldRef<"ExamClass", 'BigInt'>
    readonly school_class_id: FieldRef<"ExamClass", 'BigInt'>
  }
    

  // Custom InputTypes
  /**
   * ExamClass findUnique
   */
  export type ExamClassFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * Filter, which ExamClass to fetch.
     */
    where: ExamClassWhereUniqueInput
  }

  /**
   * ExamClass findUniqueOrThrow
   */
  export type ExamClassFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * Filter, which ExamClass to fetch.
     */
    where: ExamClassWhereUniqueInput
  }

  /**
   * ExamClass findFirst
   */
  export type ExamClassFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * Filter, which ExamClass to fetch.
     */
    where?: ExamClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamClasses to fetch.
     */
    orderBy?: ExamClassOrderByWithRelationInput | ExamClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamClasses.
     */
    cursor?: ExamClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamClasses.
     */
    distinct?: ExamClassScalarFieldEnum | ExamClassScalarFieldEnum[]
  }

  /**
   * ExamClass findFirstOrThrow
   */
  export type ExamClassFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * Filter, which ExamClass to fetch.
     */
    where?: ExamClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamClasses to fetch.
     */
    orderBy?: ExamClassOrderByWithRelationInput | ExamClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamClasses.
     */
    cursor?: ExamClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamClasses.
     */
    distinct?: ExamClassScalarFieldEnum | ExamClassScalarFieldEnum[]
  }

  /**
   * ExamClass findMany
   */
  export type ExamClassFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * Filter, which ExamClasses to fetch.
     */
    where?: ExamClassWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamClasses to fetch.
     */
    orderBy?: ExamClassOrderByWithRelationInput | ExamClassOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExamClasses.
     */
    cursor?: ExamClassWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamClasses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamClasses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamClasses.
     */
    distinct?: ExamClassScalarFieldEnum | ExamClassScalarFieldEnum[]
  }

  /**
   * ExamClass create
   */
  export type ExamClassCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * The data needed to create a ExamClass.
     */
    data: XOR<ExamClassCreateInput, ExamClassUncheckedCreateInput>
  }

  /**
   * ExamClass createMany
   */
  export type ExamClassCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExamClasses.
     */
    data: ExamClassCreateManyInput | ExamClassCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExamClass createManyAndReturn
   */
  export type ExamClassCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * The data used to create many ExamClasses.
     */
    data: ExamClassCreateManyInput | ExamClassCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamClass update
   */
  export type ExamClassUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * The data needed to update a ExamClass.
     */
    data: XOR<ExamClassUpdateInput, ExamClassUncheckedUpdateInput>
    /**
     * Choose, which ExamClass to update.
     */
    where: ExamClassWhereUniqueInput
  }

  /**
   * ExamClass updateMany
   */
  export type ExamClassUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExamClasses.
     */
    data: XOR<ExamClassUpdateManyMutationInput, ExamClassUncheckedUpdateManyInput>
    /**
     * Filter which ExamClasses to update
     */
    where?: ExamClassWhereInput
    /**
     * Limit how many ExamClasses to update.
     */
    limit?: number
  }

  /**
   * ExamClass updateManyAndReturn
   */
  export type ExamClassUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * The data used to update ExamClasses.
     */
    data: XOR<ExamClassUpdateManyMutationInput, ExamClassUncheckedUpdateManyInput>
    /**
     * Filter which ExamClasses to update
     */
    where?: ExamClassWhereInput
    /**
     * Limit how many ExamClasses to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamClass upsert
   */
  export type ExamClassUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * The filter to search for the ExamClass to update in case it exists.
     */
    where: ExamClassWhereUniqueInput
    /**
     * In case the ExamClass found by the `where` argument doesn't exist, create a new ExamClass with this data.
     */
    create: XOR<ExamClassCreateInput, ExamClassUncheckedCreateInput>
    /**
     * In case the ExamClass was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamClassUpdateInput, ExamClassUncheckedUpdateInput>
  }

  /**
   * ExamClass delete
   */
  export type ExamClassDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
    /**
     * Filter which ExamClass to delete.
     */
    where: ExamClassWhereUniqueInput
  }

  /**
   * ExamClass deleteMany
   */
  export type ExamClassDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamClasses to delete
     */
    where?: ExamClassWhereInput
    /**
     * Limit how many ExamClasses to delete.
     */
    limit?: number
  }

  /**
   * ExamClass without action
   */
  export type ExamClassDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamClass
     */
    select?: ExamClassSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamClass
     */
    omit?: ExamClassOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamClassInclude<ExtArgs> | null
  }


  /**
   * Model ExamRegistration
   */

  export type AggregateExamRegistration = {
    _count: ExamRegistrationCountAggregateOutputType | null
    _avg: ExamRegistrationAvgAggregateOutputType | null
    _sum: ExamRegistrationSumAggregateOutputType | null
    _min: ExamRegistrationMinAggregateOutputType | null
    _max: ExamRegistrationMaxAggregateOutputType | null
  }

  export type ExamRegistrationAvgAggregateOutputType = {
    id: number | null
    exam_id: number | null
    student_id: number | null
  }

  export type ExamRegistrationSumAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    student_id: bigint | null
  }

  export type ExamRegistrationMinAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    student_id: bigint | null
  }

  export type ExamRegistrationMaxAggregateOutputType = {
    id: bigint | null
    exam_id: bigint | null
    student_id: bigint | null
  }

  export type ExamRegistrationCountAggregateOutputType = {
    id: number
    exam_id: number
    student_id: number
    _all: number
  }


  export type ExamRegistrationAvgAggregateInputType = {
    id?: true
    exam_id?: true
    student_id?: true
  }

  export type ExamRegistrationSumAggregateInputType = {
    id?: true
    exam_id?: true
    student_id?: true
  }

  export type ExamRegistrationMinAggregateInputType = {
    id?: true
    exam_id?: true
    student_id?: true
  }

  export type ExamRegistrationMaxAggregateInputType = {
    id?: true
    exam_id?: true
    student_id?: true
  }

  export type ExamRegistrationCountAggregateInputType = {
    id?: true
    exam_id?: true
    student_id?: true
    _all?: true
  }

  export type ExamRegistrationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamRegistration to aggregate.
     */
    where?: ExamRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamRegistrations to fetch.
     */
    orderBy?: ExamRegistrationOrderByWithRelationInput | ExamRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExamRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExamRegistrations
    **/
    _count?: true | ExamRegistrationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExamRegistrationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExamRegistrationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExamRegistrationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExamRegistrationMaxAggregateInputType
  }

  export type GetExamRegistrationAggregateType<T extends ExamRegistrationAggregateArgs> = {
        [P in keyof T & keyof AggregateExamRegistration]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExamRegistration[P]>
      : GetScalarType<T[P], AggregateExamRegistration[P]>
  }




  export type ExamRegistrationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExamRegistrationWhereInput
    orderBy?: ExamRegistrationOrderByWithAggregationInput | ExamRegistrationOrderByWithAggregationInput[]
    by: ExamRegistrationScalarFieldEnum[] | ExamRegistrationScalarFieldEnum
    having?: ExamRegistrationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExamRegistrationCountAggregateInputType | true
    _avg?: ExamRegistrationAvgAggregateInputType
    _sum?: ExamRegistrationSumAggregateInputType
    _min?: ExamRegistrationMinAggregateInputType
    _max?: ExamRegistrationMaxAggregateInputType
  }

  export type ExamRegistrationGroupByOutputType = {
    id: bigint
    exam_id: bigint
    student_id: bigint
    _count: ExamRegistrationCountAggregateOutputType | null
    _avg: ExamRegistrationAvgAggregateOutputType | null
    _sum: ExamRegistrationSumAggregateOutputType | null
    _min: ExamRegistrationMinAggregateOutputType | null
    _max: ExamRegistrationMaxAggregateOutputType | null
  }

  type GetExamRegistrationGroupByPayload<T extends ExamRegistrationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExamRegistrationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExamRegistrationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExamRegistrationGroupByOutputType[P]>
            : GetScalarType<T[P], ExamRegistrationGroupByOutputType[P]>
        }
      >
    >


  export type ExamRegistrationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    student_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examRegistration"]>

  export type ExamRegistrationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    student_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examRegistration"]>

  export type ExamRegistrationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    exam_id?: boolean
    student_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["examRegistration"]>

  export type ExamRegistrationSelectScalar = {
    id?: boolean
    exam_id?: boolean
    student_id?: boolean
  }

  export type ExamRegistrationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "exam_id" | "student_id", ExtArgs["result"]["examRegistration"]>
  export type ExamRegistrationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type ExamRegistrationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type ExamRegistrationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $ExamRegistrationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExamRegistration"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
      student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      exam_id: bigint
      student_id: bigint
    }, ExtArgs["result"]["examRegistration"]>
    composites: {}
  }

  type ExamRegistrationGetPayload<S extends boolean | null | undefined | ExamRegistrationDefaultArgs> = $Result.GetResult<Prisma.$ExamRegistrationPayload, S>

  type ExamRegistrationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExamRegistrationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExamRegistrationCountAggregateInputType | true
    }

  export interface ExamRegistrationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExamRegistration'], meta: { name: 'ExamRegistration' } }
    /**
     * Find zero or one ExamRegistration that matches the filter.
     * @param {ExamRegistrationFindUniqueArgs} args - Arguments to find a ExamRegistration
     * @example
     * // Get one ExamRegistration
     * const examRegistration = await prisma.examRegistration.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExamRegistrationFindUniqueArgs>(args: SelectSubset<T, ExamRegistrationFindUniqueArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ExamRegistration that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExamRegistrationFindUniqueOrThrowArgs} args - Arguments to find a ExamRegistration
     * @example
     * // Get one ExamRegistration
     * const examRegistration = await prisma.examRegistration.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExamRegistrationFindUniqueOrThrowArgs>(args: SelectSubset<T, ExamRegistrationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExamRegistration that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationFindFirstArgs} args - Arguments to find a ExamRegistration
     * @example
     * // Get one ExamRegistration
     * const examRegistration = await prisma.examRegistration.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExamRegistrationFindFirstArgs>(args?: SelectSubset<T, ExamRegistrationFindFirstArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ExamRegistration that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationFindFirstOrThrowArgs} args - Arguments to find a ExamRegistration
     * @example
     * // Get one ExamRegistration
     * const examRegistration = await prisma.examRegistration.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExamRegistrationFindFirstOrThrowArgs>(args?: SelectSubset<T, ExamRegistrationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ExamRegistrations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExamRegistrations
     * const examRegistrations = await prisma.examRegistration.findMany()
     * 
     * // Get first 10 ExamRegistrations
     * const examRegistrations = await prisma.examRegistration.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const examRegistrationWithIdOnly = await prisma.examRegistration.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExamRegistrationFindManyArgs>(args?: SelectSubset<T, ExamRegistrationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ExamRegistration.
     * @param {ExamRegistrationCreateArgs} args - Arguments to create a ExamRegistration.
     * @example
     * // Create one ExamRegistration
     * const ExamRegistration = await prisma.examRegistration.create({
     *   data: {
     *     // ... data to create a ExamRegistration
     *   }
     * })
     * 
     */
    create<T extends ExamRegistrationCreateArgs>(args: SelectSubset<T, ExamRegistrationCreateArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ExamRegistrations.
     * @param {ExamRegistrationCreateManyArgs} args - Arguments to create many ExamRegistrations.
     * @example
     * // Create many ExamRegistrations
     * const examRegistration = await prisma.examRegistration.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExamRegistrationCreateManyArgs>(args?: SelectSubset<T, ExamRegistrationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExamRegistrations and returns the data saved in the database.
     * @param {ExamRegistrationCreateManyAndReturnArgs} args - Arguments to create many ExamRegistrations.
     * @example
     * // Create many ExamRegistrations
     * const examRegistration = await prisma.examRegistration.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExamRegistrations and only return the `id`
     * const examRegistrationWithIdOnly = await prisma.examRegistration.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExamRegistrationCreateManyAndReturnArgs>(args?: SelectSubset<T, ExamRegistrationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ExamRegistration.
     * @param {ExamRegistrationDeleteArgs} args - Arguments to delete one ExamRegistration.
     * @example
     * // Delete one ExamRegistration
     * const ExamRegistration = await prisma.examRegistration.delete({
     *   where: {
     *     // ... filter to delete one ExamRegistration
     *   }
     * })
     * 
     */
    delete<T extends ExamRegistrationDeleteArgs>(args: SelectSubset<T, ExamRegistrationDeleteArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ExamRegistration.
     * @param {ExamRegistrationUpdateArgs} args - Arguments to update one ExamRegistration.
     * @example
     * // Update one ExamRegistration
     * const examRegistration = await prisma.examRegistration.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExamRegistrationUpdateArgs>(args: SelectSubset<T, ExamRegistrationUpdateArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ExamRegistrations.
     * @param {ExamRegistrationDeleteManyArgs} args - Arguments to filter ExamRegistrations to delete.
     * @example
     * // Delete a few ExamRegistrations
     * const { count } = await prisma.examRegistration.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExamRegistrationDeleteManyArgs>(args?: SelectSubset<T, ExamRegistrationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamRegistrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExamRegistrations
     * const examRegistration = await prisma.examRegistration.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExamRegistrationUpdateManyArgs>(args: SelectSubset<T, ExamRegistrationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExamRegistrations and returns the data updated in the database.
     * @param {ExamRegistrationUpdateManyAndReturnArgs} args - Arguments to update many ExamRegistrations.
     * @example
     * // Update many ExamRegistrations
     * const examRegistration = await prisma.examRegistration.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ExamRegistrations and only return the `id`
     * const examRegistrationWithIdOnly = await prisma.examRegistration.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExamRegistrationUpdateManyAndReturnArgs>(args: SelectSubset<T, ExamRegistrationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ExamRegistration.
     * @param {ExamRegistrationUpsertArgs} args - Arguments to update or create a ExamRegistration.
     * @example
     * // Update or create a ExamRegistration
     * const examRegistration = await prisma.examRegistration.upsert({
     *   create: {
     *     // ... data to create a ExamRegistration
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExamRegistration we want to update
     *   }
     * })
     */
    upsert<T extends ExamRegistrationUpsertArgs>(args: SelectSubset<T, ExamRegistrationUpsertArgs<ExtArgs>>): Prisma__ExamRegistrationClient<$Result.GetResult<Prisma.$ExamRegistrationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ExamRegistrations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationCountArgs} args - Arguments to filter ExamRegistrations to count.
     * @example
     * // Count the number of ExamRegistrations
     * const count = await prisma.examRegistration.count({
     *   where: {
     *     // ... the filter for the ExamRegistrations we want to count
     *   }
     * })
    **/
    count<T extends ExamRegistrationCountArgs>(
      args?: Subset<T, ExamRegistrationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExamRegistrationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExamRegistration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExamRegistrationAggregateArgs>(args: Subset<T, ExamRegistrationAggregateArgs>): Prisma.PrismaPromise<GetExamRegistrationAggregateType<T>>

    /**
     * Group by ExamRegistration.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExamRegistrationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExamRegistrationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExamRegistrationGroupByArgs['orderBy'] }
        : { orderBy?: ExamRegistrationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExamRegistrationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExamRegistrationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExamRegistration model
   */
  readonly fields: ExamRegistrationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExamRegistration.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExamRegistrationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExamRegistration model
   */
  interface ExamRegistrationFieldRefs {
    readonly id: FieldRef<"ExamRegistration", 'BigInt'>
    readonly exam_id: FieldRef<"ExamRegistration", 'BigInt'>
    readonly student_id: FieldRef<"ExamRegistration", 'BigInt'>
  }
    

  // Custom InputTypes
  /**
   * ExamRegistration findUnique
   */
  export type ExamRegistrationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which ExamRegistration to fetch.
     */
    where: ExamRegistrationWhereUniqueInput
  }

  /**
   * ExamRegistration findUniqueOrThrow
   */
  export type ExamRegistrationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which ExamRegistration to fetch.
     */
    where: ExamRegistrationWhereUniqueInput
  }

  /**
   * ExamRegistration findFirst
   */
  export type ExamRegistrationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which ExamRegistration to fetch.
     */
    where?: ExamRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamRegistrations to fetch.
     */
    orderBy?: ExamRegistrationOrderByWithRelationInput | ExamRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamRegistrations.
     */
    cursor?: ExamRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamRegistrations.
     */
    distinct?: ExamRegistrationScalarFieldEnum | ExamRegistrationScalarFieldEnum[]
  }

  /**
   * ExamRegistration findFirstOrThrow
   */
  export type ExamRegistrationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which ExamRegistration to fetch.
     */
    where?: ExamRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamRegistrations to fetch.
     */
    orderBy?: ExamRegistrationOrderByWithRelationInput | ExamRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExamRegistrations.
     */
    cursor?: ExamRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamRegistrations.
     */
    distinct?: ExamRegistrationScalarFieldEnum | ExamRegistrationScalarFieldEnum[]
  }

  /**
   * ExamRegistration findMany
   */
  export type ExamRegistrationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * Filter, which ExamRegistrations to fetch.
     */
    where?: ExamRegistrationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExamRegistrations to fetch.
     */
    orderBy?: ExamRegistrationOrderByWithRelationInput | ExamRegistrationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExamRegistrations.
     */
    cursor?: ExamRegistrationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExamRegistrations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExamRegistrations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExamRegistrations.
     */
    distinct?: ExamRegistrationScalarFieldEnum | ExamRegistrationScalarFieldEnum[]
  }

  /**
   * ExamRegistration create
   */
  export type ExamRegistrationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * The data needed to create a ExamRegistration.
     */
    data: XOR<ExamRegistrationCreateInput, ExamRegistrationUncheckedCreateInput>
  }

  /**
   * ExamRegistration createMany
   */
  export type ExamRegistrationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExamRegistrations.
     */
    data: ExamRegistrationCreateManyInput | ExamRegistrationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExamRegistration createManyAndReturn
   */
  export type ExamRegistrationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * The data used to create many ExamRegistrations.
     */
    data: ExamRegistrationCreateManyInput | ExamRegistrationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamRegistration update
   */
  export type ExamRegistrationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * The data needed to update a ExamRegistration.
     */
    data: XOR<ExamRegistrationUpdateInput, ExamRegistrationUncheckedUpdateInput>
    /**
     * Choose, which ExamRegistration to update.
     */
    where: ExamRegistrationWhereUniqueInput
  }

  /**
   * ExamRegistration updateMany
   */
  export type ExamRegistrationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExamRegistrations.
     */
    data: XOR<ExamRegistrationUpdateManyMutationInput, ExamRegistrationUncheckedUpdateManyInput>
    /**
     * Filter which ExamRegistrations to update
     */
    where?: ExamRegistrationWhereInput
    /**
     * Limit how many ExamRegistrations to update.
     */
    limit?: number
  }

  /**
   * ExamRegistration updateManyAndReturn
   */
  export type ExamRegistrationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * The data used to update ExamRegistrations.
     */
    data: XOR<ExamRegistrationUpdateManyMutationInput, ExamRegistrationUncheckedUpdateManyInput>
    /**
     * Filter which ExamRegistrations to update
     */
    where?: ExamRegistrationWhereInput
    /**
     * Limit how many ExamRegistrations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExamRegistration upsert
   */
  export type ExamRegistrationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * The filter to search for the ExamRegistration to update in case it exists.
     */
    where: ExamRegistrationWhereUniqueInput
    /**
     * In case the ExamRegistration found by the `where` argument doesn't exist, create a new ExamRegistration with this data.
     */
    create: XOR<ExamRegistrationCreateInput, ExamRegistrationUncheckedCreateInput>
    /**
     * In case the ExamRegistration was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExamRegistrationUpdateInput, ExamRegistrationUncheckedUpdateInput>
  }

  /**
   * ExamRegistration delete
   */
  export type ExamRegistrationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
    /**
     * Filter which ExamRegistration to delete.
     */
    where: ExamRegistrationWhereUniqueInput
  }

  /**
   * ExamRegistration deleteMany
   */
  export type ExamRegistrationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExamRegistrations to delete
     */
    where?: ExamRegistrationWhereInput
    /**
     * Limit how many ExamRegistrations to delete.
     */
    limit?: number
  }

  /**
   * ExamRegistration without action
   */
  export type ExamRegistrationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExamRegistration
     */
    select?: ExamRegistrationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ExamRegistration
     */
    omit?: ExamRegistrationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExamRegistrationInclude<ExtArgs> | null
  }


  /**
   * Model Allocation
   */

  export type AggregateAllocation = {
    _count: AllocationCountAggregateOutputType | null
    _avg: AllocationAvgAggregateOutputType | null
    _sum: AllocationSumAggregateOutputType | null
    _min: AllocationMinAggregateOutputType | null
    _max: AllocationMaxAggregateOutputType | null
  }

  export type AllocationAvgAggregateOutputType = {
    id: number | null
    seat_number: number | null
    exam_id: number | null
    student_id: number | null
    bench_id: number | null
  }

  export type AllocationSumAggregateOutputType = {
    id: bigint | null
    seat_number: number | null
    exam_id: bigint | null
    student_id: bigint | null
    bench_id: bigint | null
  }

  export type AllocationMinAggregateOutputType = {
    id: bigint | null
    seat_number: number | null
    exam_id: bigint | null
    student_id: bigint | null
    bench_id: bigint | null
  }

  export type AllocationMaxAggregateOutputType = {
    id: bigint | null
    seat_number: number | null
    exam_id: bigint | null
    student_id: bigint | null
    bench_id: bigint | null
  }

  export type AllocationCountAggregateOutputType = {
    id: number
    seat_number: number
    exam_id: number
    student_id: number
    bench_id: number
    _all: number
  }


  export type AllocationAvgAggregateInputType = {
    id?: true
    seat_number?: true
    exam_id?: true
    student_id?: true
    bench_id?: true
  }

  export type AllocationSumAggregateInputType = {
    id?: true
    seat_number?: true
    exam_id?: true
    student_id?: true
    bench_id?: true
  }

  export type AllocationMinAggregateInputType = {
    id?: true
    seat_number?: true
    exam_id?: true
    student_id?: true
    bench_id?: true
  }

  export type AllocationMaxAggregateInputType = {
    id?: true
    seat_number?: true
    exam_id?: true
    student_id?: true
    bench_id?: true
  }

  export type AllocationCountAggregateInputType = {
    id?: true
    seat_number?: true
    exam_id?: true
    student_id?: true
    bench_id?: true
    _all?: true
  }

  export type AllocationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Allocation to aggregate.
     */
    where?: AllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Allocations to fetch.
     */
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Allocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Allocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Allocations
    **/
    _count?: true | AllocationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AllocationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AllocationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AllocationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AllocationMaxAggregateInputType
  }

  export type GetAllocationAggregateType<T extends AllocationAggregateArgs> = {
        [P in keyof T & keyof AggregateAllocation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAllocation[P]>
      : GetScalarType<T[P], AggregateAllocation[P]>
  }




  export type AllocationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AllocationWhereInput
    orderBy?: AllocationOrderByWithAggregationInput | AllocationOrderByWithAggregationInput[]
    by: AllocationScalarFieldEnum[] | AllocationScalarFieldEnum
    having?: AllocationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AllocationCountAggregateInputType | true
    _avg?: AllocationAvgAggregateInputType
    _sum?: AllocationSumAggregateInputType
    _min?: AllocationMinAggregateInputType
    _max?: AllocationMaxAggregateInputType
  }

  export type AllocationGroupByOutputType = {
    id: bigint
    seat_number: number
    exam_id: bigint
    student_id: bigint
    bench_id: bigint
    _count: AllocationCountAggregateOutputType | null
    _avg: AllocationAvgAggregateOutputType | null
    _sum: AllocationSumAggregateOutputType | null
    _min: AllocationMinAggregateOutputType | null
    _max: AllocationMaxAggregateOutputType | null
  }

  type GetAllocationGroupByPayload<T extends AllocationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AllocationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AllocationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AllocationGroupByOutputType[P]>
            : GetScalarType<T[P], AllocationGroupByOutputType[P]>
        }
      >
    >


  export type AllocationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    seat_number?: boolean
    exam_id?: boolean
    student_id?: boolean
    bench_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["allocation"]>

  export type AllocationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    seat_number?: boolean
    exam_id?: boolean
    student_id?: boolean
    bench_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["allocation"]>

  export type AllocationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    seat_number?: boolean
    exam_id?: boolean
    student_id?: boolean
    bench_id?: boolean
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["allocation"]>

  export type AllocationSelectScalar = {
    id?: boolean
    seat_number?: boolean
    exam_id?: boolean
    student_id?: boolean
    bench_id?: boolean
  }

  export type AllocationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "seat_number" | "exam_id" | "student_id" | "bench_id", ExtArgs["result"]["allocation"]>
  export type AllocationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }
  export type AllocationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }
  export type AllocationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    exam?: boolean | ExamDefaultArgs<ExtArgs>
    student?: boolean | StudentDefaultArgs<ExtArgs>
    bench?: boolean | BenchDefaultArgs<ExtArgs>
  }

  export type $AllocationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Allocation"
    objects: {
      exam: Prisma.$ExamPayload<ExtArgs>
      student: Prisma.$StudentPayload<ExtArgs>
      bench: Prisma.$BenchPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      seat_number: number
      exam_id: bigint
      student_id: bigint
      bench_id: bigint
    }, ExtArgs["result"]["allocation"]>
    composites: {}
  }

  type AllocationGetPayload<S extends boolean | null | undefined | AllocationDefaultArgs> = $Result.GetResult<Prisma.$AllocationPayload, S>

  type AllocationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AllocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AllocationCountAggregateInputType | true
    }

  export interface AllocationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Allocation'], meta: { name: 'Allocation' } }
    /**
     * Find zero or one Allocation that matches the filter.
     * @param {AllocationFindUniqueArgs} args - Arguments to find a Allocation
     * @example
     * // Get one Allocation
     * const allocation = await prisma.allocation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AllocationFindUniqueArgs>(args: SelectSubset<T, AllocationFindUniqueArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Allocation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AllocationFindUniqueOrThrowArgs} args - Arguments to find a Allocation
     * @example
     * // Get one Allocation
     * const allocation = await prisma.allocation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AllocationFindUniqueOrThrowArgs>(args: SelectSubset<T, AllocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Allocation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationFindFirstArgs} args - Arguments to find a Allocation
     * @example
     * // Get one Allocation
     * const allocation = await prisma.allocation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AllocationFindFirstArgs>(args?: SelectSubset<T, AllocationFindFirstArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Allocation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationFindFirstOrThrowArgs} args - Arguments to find a Allocation
     * @example
     * // Get one Allocation
     * const allocation = await prisma.allocation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AllocationFindFirstOrThrowArgs>(args?: SelectSubset<T, AllocationFindFirstOrThrowArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Allocations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Allocations
     * const allocations = await prisma.allocation.findMany()
     * 
     * // Get first 10 Allocations
     * const allocations = await prisma.allocation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const allocationWithIdOnly = await prisma.allocation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AllocationFindManyArgs>(args?: SelectSubset<T, AllocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Allocation.
     * @param {AllocationCreateArgs} args - Arguments to create a Allocation.
     * @example
     * // Create one Allocation
     * const Allocation = await prisma.allocation.create({
     *   data: {
     *     // ... data to create a Allocation
     *   }
     * })
     * 
     */
    create<T extends AllocationCreateArgs>(args: SelectSubset<T, AllocationCreateArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Allocations.
     * @param {AllocationCreateManyArgs} args - Arguments to create many Allocations.
     * @example
     * // Create many Allocations
     * const allocation = await prisma.allocation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AllocationCreateManyArgs>(args?: SelectSubset<T, AllocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Allocations and returns the data saved in the database.
     * @param {AllocationCreateManyAndReturnArgs} args - Arguments to create many Allocations.
     * @example
     * // Create many Allocations
     * const allocation = await prisma.allocation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Allocations and only return the `id`
     * const allocationWithIdOnly = await prisma.allocation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AllocationCreateManyAndReturnArgs>(args?: SelectSubset<T, AllocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Allocation.
     * @param {AllocationDeleteArgs} args - Arguments to delete one Allocation.
     * @example
     * // Delete one Allocation
     * const Allocation = await prisma.allocation.delete({
     *   where: {
     *     // ... filter to delete one Allocation
     *   }
     * })
     * 
     */
    delete<T extends AllocationDeleteArgs>(args: SelectSubset<T, AllocationDeleteArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Allocation.
     * @param {AllocationUpdateArgs} args - Arguments to update one Allocation.
     * @example
     * // Update one Allocation
     * const allocation = await prisma.allocation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AllocationUpdateArgs>(args: SelectSubset<T, AllocationUpdateArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Allocations.
     * @param {AllocationDeleteManyArgs} args - Arguments to filter Allocations to delete.
     * @example
     * // Delete a few Allocations
     * const { count } = await prisma.allocation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AllocationDeleteManyArgs>(args?: SelectSubset<T, AllocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Allocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Allocations
     * const allocation = await prisma.allocation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AllocationUpdateManyArgs>(args: SelectSubset<T, AllocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Allocations and returns the data updated in the database.
     * @param {AllocationUpdateManyAndReturnArgs} args - Arguments to update many Allocations.
     * @example
     * // Update many Allocations
     * const allocation = await prisma.allocation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Allocations and only return the `id`
     * const allocationWithIdOnly = await prisma.allocation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AllocationUpdateManyAndReturnArgs>(args: SelectSubset<T, AllocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Allocation.
     * @param {AllocationUpsertArgs} args - Arguments to update or create a Allocation.
     * @example
     * // Update or create a Allocation
     * const allocation = await prisma.allocation.upsert({
     *   create: {
     *     // ... data to create a Allocation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Allocation we want to update
     *   }
     * })
     */
    upsert<T extends AllocationUpsertArgs>(args: SelectSubset<T, AllocationUpsertArgs<ExtArgs>>): Prisma__AllocationClient<$Result.GetResult<Prisma.$AllocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Allocations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationCountArgs} args - Arguments to filter Allocations to count.
     * @example
     * // Count the number of Allocations
     * const count = await prisma.allocation.count({
     *   where: {
     *     // ... the filter for the Allocations we want to count
     *   }
     * })
    **/
    count<T extends AllocationCountArgs>(
      args?: Subset<T, AllocationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AllocationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Allocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AllocationAggregateArgs>(args: Subset<T, AllocationAggregateArgs>): Prisma.PrismaPromise<GetAllocationAggregateType<T>>

    /**
     * Group by Allocation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AllocationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AllocationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AllocationGroupByArgs['orderBy'] }
        : { orderBy?: AllocationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AllocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAllocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Allocation model
   */
  readonly fields: AllocationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Allocation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AllocationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    exam<T extends ExamDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExamDefaultArgs<ExtArgs>>): Prisma__ExamClient<$Result.GetResult<Prisma.$ExamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    bench<T extends BenchDefaultArgs<ExtArgs> = {}>(args?: Subset<T, BenchDefaultArgs<ExtArgs>>): Prisma__BenchClient<$Result.GetResult<Prisma.$BenchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Allocation model
   */
  interface AllocationFieldRefs {
    readonly id: FieldRef<"Allocation", 'BigInt'>
    readonly seat_number: FieldRef<"Allocation", 'Int'>
    readonly exam_id: FieldRef<"Allocation", 'BigInt'>
    readonly student_id: FieldRef<"Allocation", 'BigInt'>
    readonly bench_id: FieldRef<"Allocation", 'BigInt'>
  }
    

  // Custom InputTypes
  /**
   * Allocation findUnique
   */
  export type AllocationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * Filter, which Allocation to fetch.
     */
    where: AllocationWhereUniqueInput
  }

  /**
   * Allocation findUniqueOrThrow
   */
  export type AllocationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * Filter, which Allocation to fetch.
     */
    where: AllocationWhereUniqueInput
  }

  /**
   * Allocation findFirst
   */
  export type AllocationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * Filter, which Allocation to fetch.
     */
    where?: AllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Allocations to fetch.
     */
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Allocations.
     */
    cursor?: AllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Allocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Allocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Allocations.
     */
    distinct?: AllocationScalarFieldEnum | AllocationScalarFieldEnum[]
  }

  /**
   * Allocation findFirstOrThrow
   */
  export type AllocationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * Filter, which Allocation to fetch.
     */
    where?: AllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Allocations to fetch.
     */
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Allocations.
     */
    cursor?: AllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Allocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Allocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Allocations.
     */
    distinct?: AllocationScalarFieldEnum | AllocationScalarFieldEnum[]
  }

  /**
   * Allocation findMany
   */
  export type AllocationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * Filter, which Allocations to fetch.
     */
    where?: AllocationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Allocations to fetch.
     */
    orderBy?: AllocationOrderByWithRelationInput | AllocationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Allocations.
     */
    cursor?: AllocationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Allocations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Allocations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Allocations.
     */
    distinct?: AllocationScalarFieldEnum | AllocationScalarFieldEnum[]
  }

  /**
   * Allocation create
   */
  export type AllocationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * The data needed to create a Allocation.
     */
    data: XOR<AllocationCreateInput, AllocationUncheckedCreateInput>
  }

  /**
   * Allocation createMany
   */
  export type AllocationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Allocations.
     */
    data: AllocationCreateManyInput | AllocationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Allocation createManyAndReturn
   */
  export type AllocationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * The data used to create many Allocations.
     */
    data: AllocationCreateManyInput | AllocationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Allocation update
   */
  export type AllocationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * The data needed to update a Allocation.
     */
    data: XOR<AllocationUpdateInput, AllocationUncheckedUpdateInput>
    /**
     * Choose, which Allocation to update.
     */
    where: AllocationWhereUniqueInput
  }

  /**
   * Allocation updateMany
   */
  export type AllocationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Allocations.
     */
    data: XOR<AllocationUpdateManyMutationInput, AllocationUncheckedUpdateManyInput>
    /**
     * Filter which Allocations to update
     */
    where?: AllocationWhereInput
    /**
     * Limit how many Allocations to update.
     */
    limit?: number
  }

  /**
   * Allocation updateManyAndReturn
   */
  export type AllocationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * The data used to update Allocations.
     */
    data: XOR<AllocationUpdateManyMutationInput, AllocationUncheckedUpdateManyInput>
    /**
     * Filter which Allocations to update
     */
    where?: AllocationWhereInput
    /**
     * Limit how many Allocations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Allocation upsert
   */
  export type AllocationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * The filter to search for the Allocation to update in case it exists.
     */
    where: AllocationWhereUniqueInput
    /**
     * In case the Allocation found by the `where` argument doesn't exist, create a new Allocation with this data.
     */
    create: XOR<AllocationCreateInput, AllocationUncheckedCreateInput>
    /**
     * In case the Allocation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AllocationUpdateInput, AllocationUncheckedUpdateInput>
  }

  /**
   * Allocation delete
   */
  export type AllocationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
    /**
     * Filter which Allocation to delete.
     */
    where: AllocationWhereUniqueInput
  }

  /**
   * Allocation deleteMany
   */
  export type AllocationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Allocations to delete
     */
    where?: AllocationWhereInput
    /**
     * Limit how many Allocations to delete.
     */
    limit?: number
  }

  /**
   * Allocation without action
   */
  export type AllocationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Allocation
     */
    select?: AllocationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Allocation
     */
    omit?: AllocationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AllocationInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const Auth_userScalarFieldEnum: {
    id: 'id',
    password: 'password',
    last_login: 'last_login',
    is_superuser: 'is_superuser',
    username: 'username',
    first_name: 'first_name',
    last_name: 'last_name',
    email: 'email',
    is_staff: 'is_staff',
    is_active: 'is_active',
    date_joined: 'date_joined'
  };

  export type Auth_userScalarFieldEnum = (typeof Auth_userScalarFieldEnum)[keyof typeof Auth_userScalarFieldEnum]


  export const SchoolClassScalarFieldEnum: {
    id: 'id',
    class_name: 'class_name',
    section: 'section'
  };

  export type SchoolClassScalarFieldEnum = (typeof SchoolClassScalarFieldEnum)[keyof typeof SchoolClassScalarFieldEnum]


  export const StudentScalarFieldEnum: {
    id: 'id',
    name: 'name',
    roll_number: 'roll_number',
    identification_mode: 'identification_mode',
    school_class_id: 'school_class_id'
  };

  export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum]


  export const RoomScalarFieldEnum: {
    id: 'id',
    room_name: 'room_name'
  };

  export type RoomScalarFieldEnum = (typeof RoomScalarFieldEnum)[keyof typeof RoomScalarFieldEnum]


  export const BenchScalarFieldEnum: {
    id: 'id',
    bench_number: 'bench_number',
    capacity: 'capacity',
    room_id: 'room_id'
  };

  export type BenchScalarFieldEnum = (typeof BenchScalarFieldEnum)[keyof typeof BenchScalarFieldEnum]


  export const ExamScalarFieldEnum: {
    id: 'id',
    subject: 'subject',
    exam_date: 'exam_date',
    start_time: 'start_time',
    end_time: 'end_time',
    session: 'session'
  };

  export type ExamScalarFieldEnum = (typeof ExamScalarFieldEnum)[keyof typeof ExamScalarFieldEnum]


  export const ExamBenchOverrideScalarFieldEnum: {
    id: 'id',
    exam_id: 'exam_id',
    bench_id: 'bench_id',
    override_capacity: 'override_capacity',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type ExamBenchOverrideScalarFieldEnum = (typeof ExamBenchOverrideScalarFieldEnum)[keyof typeof ExamBenchOverrideScalarFieldEnum]


  export const ExamClassScalarFieldEnum: {
    id: 'id',
    exam_id: 'exam_id',
    school_class_id: 'school_class_id'
  };

  export type ExamClassScalarFieldEnum = (typeof ExamClassScalarFieldEnum)[keyof typeof ExamClassScalarFieldEnum]


  export const ExamRegistrationScalarFieldEnum: {
    id: 'id',
    exam_id: 'exam_id',
    student_id: 'student_id'
  };

  export type ExamRegistrationScalarFieldEnum = (typeof ExamRegistrationScalarFieldEnum)[keyof typeof ExamRegistrationScalarFieldEnum]


  export const AllocationScalarFieldEnum: {
    id: 'id',
    seat_number: 'seat_number',
    exam_id: 'exam_id',
    student_id: 'student_id',
    bench_id: 'bench_id'
  };

  export type AllocationScalarFieldEnum = (typeof AllocationScalarFieldEnum)[keyof typeof AllocationScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type auth_userWhereInput = {
    AND?: auth_userWhereInput | auth_userWhereInput[]
    OR?: auth_userWhereInput[]
    NOT?: auth_userWhereInput | auth_userWhereInput[]
    id?: IntFilter<"auth_user"> | number
    password?: StringFilter<"auth_user"> | string
    last_login?: DateTimeNullableFilter<"auth_user"> | Date | string | null
    is_superuser?: BoolFilter<"auth_user"> | boolean
    username?: StringFilter<"auth_user"> | string
    first_name?: StringFilter<"auth_user"> | string
    last_name?: StringFilter<"auth_user"> | string
    email?: StringFilter<"auth_user"> | string
    is_staff?: BoolFilter<"auth_user"> | boolean
    is_active?: BoolFilter<"auth_user"> | boolean
    date_joined?: DateTimeFilter<"auth_user"> | Date | string
  }

  export type auth_userOrderByWithRelationInput = {
    id?: SortOrder
    password?: SortOrder
    last_login?: SortOrderInput | SortOrder
    is_superuser?: SortOrder
    username?: SortOrder
    first_name?: SortOrder
    last_name?: SortOrder
    email?: SortOrder
    is_staff?: SortOrder
    is_active?: SortOrder
    date_joined?: SortOrder
  }

  export type auth_userWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    username?: string
    AND?: auth_userWhereInput | auth_userWhereInput[]
    OR?: auth_userWhereInput[]
    NOT?: auth_userWhereInput | auth_userWhereInput[]
    password?: StringFilter<"auth_user"> | string
    last_login?: DateTimeNullableFilter<"auth_user"> | Date | string | null
    is_superuser?: BoolFilter<"auth_user"> | boolean
    first_name?: StringFilter<"auth_user"> | string
    last_name?: StringFilter<"auth_user"> | string
    email?: StringFilter<"auth_user"> | string
    is_staff?: BoolFilter<"auth_user"> | boolean
    is_active?: BoolFilter<"auth_user"> | boolean
    date_joined?: DateTimeFilter<"auth_user"> | Date | string
  }, "id" | "username">

  export type auth_userOrderByWithAggregationInput = {
    id?: SortOrder
    password?: SortOrder
    last_login?: SortOrderInput | SortOrder
    is_superuser?: SortOrder
    username?: SortOrder
    first_name?: SortOrder
    last_name?: SortOrder
    email?: SortOrder
    is_staff?: SortOrder
    is_active?: SortOrder
    date_joined?: SortOrder
    _count?: auth_userCountOrderByAggregateInput
    _avg?: auth_userAvgOrderByAggregateInput
    _max?: auth_userMaxOrderByAggregateInput
    _min?: auth_userMinOrderByAggregateInput
    _sum?: auth_userSumOrderByAggregateInput
  }

  export type auth_userScalarWhereWithAggregatesInput = {
    AND?: auth_userScalarWhereWithAggregatesInput | auth_userScalarWhereWithAggregatesInput[]
    OR?: auth_userScalarWhereWithAggregatesInput[]
    NOT?: auth_userScalarWhereWithAggregatesInput | auth_userScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"auth_user"> | number
    password?: StringWithAggregatesFilter<"auth_user"> | string
    last_login?: DateTimeNullableWithAggregatesFilter<"auth_user"> | Date | string | null
    is_superuser?: BoolWithAggregatesFilter<"auth_user"> | boolean
    username?: StringWithAggregatesFilter<"auth_user"> | string
    first_name?: StringWithAggregatesFilter<"auth_user"> | string
    last_name?: StringWithAggregatesFilter<"auth_user"> | string
    email?: StringWithAggregatesFilter<"auth_user"> | string
    is_staff?: BoolWithAggregatesFilter<"auth_user"> | boolean
    is_active?: BoolWithAggregatesFilter<"auth_user"> | boolean
    date_joined?: DateTimeWithAggregatesFilter<"auth_user"> | Date | string
  }

  export type SchoolClassWhereInput = {
    AND?: SchoolClassWhereInput | SchoolClassWhereInput[]
    OR?: SchoolClassWhereInput[]
    NOT?: SchoolClassWhereInput | SchoolClassWhereInput[]
    id?: BigIntFilter<"SchoolClass"> | bigint | number
    class_name?: StringFilter<"SchoolClass"> | string
    section?: StringFilter<"SchoolClass"> | string
    students?: StudentListRelationFilter
    exam_classes?: ExamClassListRelationFilter
  }

  export type SchoolClassOrderByWithRelationInput = {
    id?: SortOrder
    class_name?: SortOrder
    section?: SortOrder
    students?: StudentOrderByRelationAggregateInput
    exam_classes?: ExamClassOrderByRelationAggregateInput
  }

  export type SchoolClassWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: SchoolClassWhereInput | SchoolClassWhereInput[]
    OR?: SchoolClassWhereInput[]
    NOT?: SchoolClassWhereInput | SchoolClassWhereInput[]
    class_name?: StringFilter<"SchoolClass"> | string
    section?: StringFilter<"SchoolClass"> | string
    students?: StudentListRelationFilter
    exam_classes?: ExamClassListRelationFilter
  }, "id">

  export type SchoolClassOrderByWithAggregationInput = {
    id?: SortOrder
    class_name?: SortOrder
    section?: SortOrder
    _count?: SchoolClassCountOrderByAggregateInput
    _avg?: SchoolClassAvgOrderByAggregateInput
    _max?: SchoolClassMaxOrderByAggregateInput
    _min?: SchoolClassMinOrderByAggregateInput
    _sum?: SchoolClassSumOrderByAggregateInput
  }

  export type SchoolClassScalarWhereWithAggregatesInput = {
    AND?: SchoolClassScalarWhereWithAggregatesInput | SchoolClassScalarWhereWithAggregatesInput[]
    OR?: SchoolClassScalarWhereWithAggregatesInput[]
    NOT?: SchoolClassScalarWhereWithAggregatesInput | SchoolClassScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"SchoolClass"> | bigint | number
    class_name?: StringWithAggregatesFilter<"SchoolClass"> | string
    section?: StringWithAggregatesFilter<"SchoolClass"> | string
  }

  export type StudentWhereInput = {
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    id?: BigIntFilter<"Student"> | bigint | number
    name?: StringNullableFilter<"Student"> | string | null
    roll_number?: StringFilter<"Student"> | string
    identification_mode?: StringFilter<"Student"> | string
    school_class_id?: BigIntFilter<"Student"> | bigint | number
    school_class?: XOR<SchoolClassScalarRelationFilter, SchoolClassWhereInput>
    registrations?: ExamRegistrationListRelationFilter
    allocations?: AllocationListRelationFilter
  }

  export type StudentOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    roll_number?: SortOrder
    identification_mode?: SortOrder
    school_class_id?: SortOrder
    school_class?: SchoolClassOrderByWithRelationInput
    registrations?: ExamRegistrationOrderByRelationAggregateInput
    allocations?: AllocationOrderByRelationAggregateInput
  }

  export type StudentWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    school_class_id_roll_number?: StudentSchool_class_idRoll_numberCompoundUniqueInput
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    name?: StringNullableFilter<"Student"> | string | null
    roll_number?: StringFilter<"Student"> | string
    identification_mode?: StringFilter<"Student"> | string
    school_class_id?: BigIntFilter<"Student"> | bigint | number
    school_class?: XOR<SchoolClassScalarRelationFilter, SchoolClassWhereInput>
    registrations?: ExamRegistrationListRelationFilter
    allocations?: AllocationListRelationFilter
  }, "id" | "school_class_id_roll_number">

  export type StudentOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    roll_number?: SortOrder
    identification_mode?: SortOrder
    school_class_id?: SortOrder
    _count?: StudentCountOrderByAggregateInput
    _avg?: StudentAvgOrderByAggregateInput
    _max?: StudentMaxOrderByAggregateInput
    _min?: StudentMinOrderByAggregateInput
    _sum?: StudentSumOrderByAggregateInput
  }

  export type StudentScalarWhereWithAggregatesInput = {
    AND?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    OR?: StudentScalarWhereWithAggregatesInput[]
    NOT?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Student"> | bigint | number
    name?: StringNullableWithAggregatesFilter<"Student"> | string | null
    roll_number?: StringWithAggregatesFilter<"Student"> | string
    identification_mode?: StringWithAggregatesFilter<"Student"> | string
    school_class_id?: BigIntWithAggregatesFilter<"Student"> | bigint | number
  }

  export type RoomWhereInput = {
    AND?: RoomWhereInput | RoomWhereInput[]
    OR?: RoomWhereInput[]
    NOT?: RoomWhereInput | RoomWhereInput[]
    id?: BigIntFilter<"Room"> | bigint | number
    room_name?: StringFilter<"Room"> | string
    benches?: BenchListRelationFilter
  }

  export type RoomOrderByWithRelationInput = {
    id?: SortOrder
    room_name?: SortOrder
    benches?: BenchOrderByRelationAggregateInput
  }

  export type RoomWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    room_name?: string
    AND?: RoomWhereInput | RoomWhereInput[]
    OR?: RoomWhereInput[]
    NOT?: RoomWhereInput | RoomWhereInput[]
    benches?: BenchListRelationFilter
  }, "id" | "room_name">

  export type RoomOrderByWithAggregationInput = {
    id?: SortOrder
    room_name?: SortOrder
    _count?: RoomCountOrderByAggregateInput
    _avg?: RoomAvgOrderByAggregateInput
    _max?: RoomMaxOrderByAggregateInput
    _min?: RoomMinOrderByAggregateInput
    _sum?: RoomSumOrderByAggregateInput
  }

  export type RoomScalarWhereWithAggregatesInput = {
    AND?: RoomScalarWhereWithAggregatesInput | RoomScalarWhereWithAggregatesInput[]
    OR?: RoomScalarWhereWithAggregatesInput[]
    NOT?: RoomScalarWhereWithAggregatesInput | RoomScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Room"> | bigint | number
    room_name?: StringWithAggregatesFilter<"Room"> | string
  }

  export type BenchWhereInput = {
    AND?: BenchWhereInput | BenchWhereInput[]
    OR?: BenchWhereInput[]
    NOT?: BenchWhereInput | BenchWhereInput[]
    id?: BigIntFilter<"Bench"> | bigint | number
    bench_number?: IntFilter<"Bench"> | number
    capacity?: IntFilter<"Bench"> | number
    room_id?: BigIntFilter<"Bench"> | bigint | number
    room?: XOR<RoomScalarRelationFilter, RoomWhereInput>
    allocations?: AllocationListRelationFilter
    bench_overrides?: ExamBenchOverrideListRelationFilter
  }

  export type BenchOrderByWithRelationInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
    room?: RoomOrderByWithRelationInput
    allocations?: AllocationOrderByRelationAggregateInput
    bench_overrides?: ExamBenchOverrideOrderByRelationAggregateInput
  }

  export type BenchWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    room_id_bench_number?: BenchRoom_idBench_numberCompoundUniqueInput
    AND?: BenchWhereInput | BenchWhereInput[]
    OR?: BenchWhereInput[]
    NOT?: BenchWhereInput | BenchWhereInput[]
    bench_number?: IntFilter<"Bench"> | number
    capacity?: IntFilter<"Bench"> | number
    room_id?: BigIntFilter<"Bench"> | bigint | number
    room?: XOR<RoomScalarRelationFilter, RoomWhereInput>
    allocations?: AllocationListRelationFilter
    bench_overrides?: ExamBenchOverrideListRelationFilter
  }, "id" | "room_id_bench_number">

  export type BenchOrderByWithAggregationInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
    _count?: BenchCountOrderByAggregateInput
    _avg?: BenchAvgOrderByAggregateInput
    _max?: BenchMaxOrderByAggregateInput
    _min?: BenchMinOrderByAggregateInput
    _sum?: BenchSumOrderByAggregateInput
  }

  export type BenchScalarWhereWithAggregatesInput = {
    AND?: BenchScalarWhereWithAggregatesInput | BenchScalarWhereWithAggregatesInput[]
    OR?: BenchScalarWhereWithAggregatesInput[]
    NOT?: BenchScalarWhereWithAggregatesInput | BenchScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Bench"> | bigint | number
    bench_number?: IntWithAggregatesFilter<"Bench"> | number
    capacity?: IntWithAggregatesFilter<"Bench"> | number
    room_id?: BigIntWithAggregatesFilter<"Bench"> | bigint | number
  }

  export type ExamWhereInput = {
    AND?: ExamWhereInput | ExamWhereInput[]
    OR?: ExamWhereInput[]
    NOT?: ExamWhereInput | ExamWhereInput[]
    id?: BigIntFilter<"Exam"> | bigint | number
    subject?: StringFilter<"Exam"> | string
    exam_date?: DateTimeFilter<"Exam"> | Date | string
    start_time?: DateTimeFilter<"Exam"> | Date | string
    end_time?: DateTimeFilter<"Exam"> | Date | string
    session?: StringNullableFilter<"Exam"> | string | null
    registrations?: ExamRegistrationListRelationFilter
    allocations?: AllocationListRelationFilter
    bench_overrides?: ExamBenchOverrideListRelationFilter
    exam_classes?: ExamClassListRelationFilter
  }

  export type ExamOrderByWithRelationInput = {
    id?: SortOrder
    subject?: SortOrder
    exam_date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    session?: SortOrderInput | SortOrder
    registrations?: ExamRegistrationOrderByRelationAggregateInput
    allocations?: AllocationOrderByRelationAggregateInput
    bench_overrides?: ExamBenchOverrideOrderByRelationAggregateInput
    exam_classes?: ExamClassOrderByRelationAggregateInput
  }

  export type ExamWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: ExamWhereInput | ExamWhereInput[]
    OR?: ExamWhereInput[]
    NOT?: ExamWhereInput | ExamWhereInput[]
    subject?: StringFilter<"Exam"> | string
    exam_date?: DateTimeFilter<"Exam"> | Date | string
    start_time?: DateTimeFilter<"Exam"> | Date | string
    end_time?: DateTimeFilter<"Exam"> | Date | string
    session?: StringNullableFilter<"Exam"> | string | null
    registrations?: ExamRegistrationListRelationFilter
    allocations?: AllocationListRelationFilter
    bench_overrides?: ExamBenchOverrideListRelationFilter
    exam_classes?: ExamClassListRelationFilter
  }, "id">

  export type ExamOrderByWithAggregationInput = {
    id?: SortOrder
    subject?: SortOrder
    exam_date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    session?: SortOrderInput | SortOrder
    _count?: ExamCountOrderByAggregateInput
    _avg?: ExamAvgOrderByAggregateInput
    _max?: ExamMaxOrderByAggregateInput
    _min?: ExamMinOrderByAggregateInput
    _sum?: ExamSumOrderByAggregateInput
  }

  export type ExamScalarWhereWithAggregatesInput = {
    AND?: ExamScalarWhereWithAggregatesInput | ExamScalarWhereWithAggregatesInput[]
    OR?: ExamScalarWhereWithAggregatesInput[]
    NOT?: ExamScalarWhereWithAggregatesInput | ExamScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Exam"> | bigint | number
    subject?: StringWithAggregatesFilter<"Exam"> | string
    exam_date?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
    start_time?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
    end_time?: DateTimeWithAggregatesFilter<"Exam"> | Date | string
    session?: StringNullableWithAggregatesFilter<"Exam"> | string | null
  }

  export type ExamBenchOverrideWhereInput = {
    AND?: ExamBenchOverrideWhereInput | ExamBenchOverrideWhereInput[]
    OR?: ExamBenchOverrideWhereInput[]
    NOT?: ExamBenchOverrideWhereInput | ExamBenchOverrideWhereInput[]
    id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    exam_id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    bench_id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    override_capacity?: IntFilter<"ExamBenchOverride"> | number
    created_at?: DateTimeFilter<"ExamBenchOverride"> | Date | string
    updated_at?: DateTimeFilter<"ExamBenchOverride"> | Date | string
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    bench?: XOR<BenchScalarRelationFilter, BenchWhereInput>
  }

  export type ExamBenchOverrideOrderByWithRelationInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    exam?: ExamOrderByWithRelationInput
    bench?: BenchOrderByWithRelationInput
  }

  export type ExamBenchOverrideWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    exam_id_bench_id?: ExamBenchOverrideExam_idBench_idCompoundUniqueInput
    AND?: ExamBenchOverrideWhereInput | ExamBenchOverrideWhereInput[]
    OR?: ExamBenchOverrideWhereInput[]
    NOT?: ExamBenchOverrideWhereInput | ExamBenchOverrideWhereInput[]
    exam_id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    bench_id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    override_capacity?: IntFilter<"ExamBenchOverride"> | number
    created_at?: DateTimeFilter<"ExamBenchOverride"> | Date | string
    updated_at?: DateTimeFilter<"ExamBenchOverride"> | Date | string
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    bench?: XOR<BenchScalarRelationFilter, BenchWhereInput>
  }, "id" | "exam_id_bench_id">

  export type ExamBenchOverrideOrderByWithAggregationInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: ExamBenchOverrideCountOrderByAggregateInput
    _avg?: ExamBenchOverrideAvgOrderByAggregateInput
    _max?: ExamBenchOverrideMaxOrderByAggregateInput
    _min?: ExamBenchOverrideMinOrderByAggregateInput
    _sum?: ExamBenchOverrideSumOrderByAggregateInput
  }

  export type ExamBenchOverrideScalarWhereWithAggregatesInput = {
    AND?: ExamBenchOverrideScalarWhereWithAggregatesInput | ExamBenchOverrideScalarWhereWithAggregatesInput[]
    OR?: ExamBenchOverrideScalarWhereWithAggregatesInput[]
    NOT?: ExamBenchOverrideScalarWhereWithAggregatesInput | ExamBenchOverrideScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ExamBenchOverride"> | bigint | number
    exam_id?: BigIntWithAggregatesFilter<"ExamBenchOverride"> | bigint | number
    bench_id?: BigIntWithAggregatesFilter<"ExamBenchOverride"> | bigint | number
    override_capacity?: IntWithAggregatesFilter<"ExamBenchOverride"> | number
    created_at?: DateTimeWithAggregatesFilter<"ExamBenchOverride"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"ExamBenchOverride"> | Date | string
  }

  export type ExamClassWhereInput = {
    AND?: ExamClassWhereInput | ExamClassWhereInput[]
    OR?: ExamClassWhereInput[]
    NOT?: ExamClassWhereInput | ExamClassWhereInput[]
    id?: BigIntFilter<"ExamClass"> | bigint | number
    exam_id?: BigIntFilter<"ExamClass"> | bigint | number
    school_class_id?: BigIntFilter<"ExamClass"> | bigint | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    school_class?: XOR<SchoolClassScalarRelationFilter, SchoolClassWhereInput>
  }

  export type ExamClassOrderByWithRelationInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
    exam?: ExamOrderByWithRelationInput
    school_class?: SchoolClassOrderByWithRelationInput
  }

  export type ExamClassWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    exam_id_school_class_id?: ExamClassExam_idSchool_class_idCompoundUniqueInput
    AND?: ExamClassWhereInput | ExamClassWhereInput[]
    OR?: ExamClassWhereInput[]
    NOT?: ExamClassWhereInput | ExamClassWhereInput[]
    exam_id?: BigIntFilter<"ExamClass"> | bigint | number
    school_class_id?: BigIntFilter<"ExamClass"> | bigint | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    school_class?: XOR<SchoolClassScalarRelationFilter, SchoolClassWhereInput>
  }, "id" | "exam_id_school_class_id">

  export type ExamClassOrderByWithAggregationInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
    _count?: ExamClassCountOrderByAggregateInput
    _avg?: ExamClassAvgOrderByAggregateInput
    _max?: ExamClassMaxOrderByAggregateInput
    _min?: ExamClassMinOrderByAggregateInput
    _sum?: ExamClassSumOrderByAggregateInput
  }

  export type ExamClassScalarWhereWithAggregatesInput = {
    AND?: ExamClassScalarWhereWithAggregatesInput | ExamClassScalarWhereWithAggregatesInput[]
    OR?: ExamClassScalarWhereWithAggregatesInput[]
    NOT?: ExamClassScalarWhereWithAggregatesInput | ExamClassScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ExamClass"> | bigint | number
    exam_id?: BigIntWithAggregatesFilter<"ExamClass"> | bigint | number
    school_class_id?: BigIntWithAggregatesFilter<"ExamClass"> | bigint | number
  }

  export type ExamRegistrationWhereInput = {
    AND?: ExamRegistrationWhereInput | ExamRegistrationWhereInput[]
    OR?: ExamRegistrationWhereInput[]
    NOT?: ExamRegistrationWhereInput | ExamRegistrationWhereInput[]
    id?: BigIntFilter<"ExamRegistration"> | bigint | number
    exam_id?: BigIntFilter<"ExamRegistration"> | bigint | number
    student_id?: BigIntFilter<"ExamRegistration"> | bigint | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
  }

  export type ExamRegistrationOrderByWithRelationInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    exam?: ExamOrderByWithRelationInput
    student?: StudentOrderByWithRelationInput
  }

  export type ExamRegistrationWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    exam_id_student_id?: ExamRegistrationExam_idStudent_idCompoundUniqueInput
    AND?: ExamRegistrationWhereInput | ExamRegistrationWhereInput[]
    OR?: ExamRegistrationWhereInput[]
    NOT?: ExamRegistrationWhereInput | ExamRegistrationWhereInput[]
    exam_id?: BigIntFilter<"ExamRegistration"> | bigint | number
    student_id?: BigIntFilter<"ExamRegistration"> | bigint | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
  }, "id" | "exam_id_student_id">

  export type ExamRegistrationOrderByWithAggregationInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    _count?: ExamRegistrationCountOrderByAggregateInput
    _avg?: ExamRegistrationAvgOrderByAggregateInput
    _max?: ExamRegistrationMaxOrderByAggregateInput
    _min?: ExamRegistrationMinOrderByAggregateInput
    _sum?: ExamRegistrationSumOrderByAggregateInput
  }

  export type ExamRegistrationScalarWhereWithAggregatesInput = {
    AND?: ExamRegistrationScalarWhereWithAggregatesInput | ExamRegistrationScalarWhereWithAggregatesInput[]
    OR?: ExamRegistrationScalarWhereWithAggregatesInput[]
    NOT?: ExamRegistrationScalarWhereWithAggregatesInput | ExamRegistrationScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ExamRegistration"> | bigint | number
    exam_id?: BigIntWithAggregatesFilter<"ExamRegistration"> | bigint | number
    student_id?: BigIntWithAggregatesFilter<"ExamRegistration"> | bigint | number
  }

  export type AllocationWhereInput = {
    AND?: AllocationWhereInput | AllocationWhereInput[]
    OR?: AllocationWhereInput[]
    NOT?: AllocationWhereInput | AllocationWhereInput[]
    id?: BigIntFilter<"Allocation"> | bigint | number
    seat_number?: IntFilter<"Allocation"> | number
    exam_id?: BigIntFilter<"Allocation"> | bigint | number
    student_id?: BigIntFilter<"Allocation"> | bigint | number
    bench_id?: BigIntFilter<"Allocation"> | bigint | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    bench?: XOR<BenchScalarRelationFilter, BenchWhereInput>
  }

  export type AllocationOrderByWithRelationInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
    exam?: ExamOrderByWithRelationInput
    student?: StudentOrderByWithRelationInput
    bench?: BenchOrderByWithRelationInput
  }

  export type AllocationWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    exam_id_student_id?: AllocationExam_idStudent_idCompoundUniqueInput
    exam_id_bench_id_seat_number?: AllocationExam_idBench_idSeat_numberCompoundUniqueInput
    AND?: AllocationWhereInput | AllocationWhereInput[]
    OR?: AllocationWhereInput[]
    NOT?: AllocationWhereInput | AllocationWhereInput[]
    seat_number?: IntFilter<"Allocation"> | number
    exam_id?: BigIntFilter<"Allocation"> | bigint | number
    student_id?: BigIntFilter<"Allocation"> | bigint | number
    bench_id?: BigIntFilter<"Allocation"> | bigint | number
    exam?: XOR<ExamScalarRelationFilter, ExamWhereInput>
    student?: XOR<StudentScalarRelationFilter, StudentWhereInput>
    bench?: XOR<BenchScalarRelationFilter, BenchWhereInput>
  }, "id" | "exam_id_student_id" | "exam_id_bench_id_seat_number">

  export type AllocationOrderByWithAggregationInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
    _count?: AllocationCountOrderByAggregateInput
    _avg?: AllocationAvgOrderByAggregateInput
    _max?: AllocationMaxOrderByAggregateInput
    _min?: AllocationMinOrderByAggregateInput
    _sum?: AllocationSumOrderByAggregateInput
  }

  export type AllocationScalarWhereWithAggregatesInput = {
    AND?: AllocationScalarWhereWithAggregatesInput | AllocationScalarWhereWithAggregatesInput[]
    OR?: AllocationScalarWhereWithAggregatesInput[]
    NOT?: AllocationScalarWhereWithAggregatesInput | AllocationScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"Allocation"> | bigint | number
    seat_number?: IntWithAggregatesFilter<"Allocation"> | number
    exam_id?: BigIntWithAggregatesFilter<"Allocation"> | bigint | number
    student_id?: BigIntWithAggregatesFilter<"Allocation"> | bigint | number
    bench_id?: BigIntWithAggregatesFilter<"Allocation"> | bigint | number
  }

  export type auth_userCreateInput = {
    password: string
    last_login?: Date | string | null
    is_superuser: boolean
    username: string
    first_name: string
    last_name: string
    email: string
    is_staff: boolean
    is_active: boolean
    date_joined: Date | string
  }

  export type auth_userUncheckedCreateInput = {
    id?: number
    password: string
    last_login?: Date | string | null
    is_superuser: boolean
    username: string
    first_name: string
    last_name: string
    email: string
    is_staff: boolean
    is_active: boolean
    date_joined: Date | string
  }

  export type auth_userUpdateInput = {
    password?: StringFieldUpdateOperationsInput | string
    last_login?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_superuser?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    first_name?: StringFieldUpdateOperationsInput | string
    last_name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    is_staff?: BoolFieldUpdateOperationsInput | boolean
    is_active?: BoolFieldUpdateOperationsInput | boolean
    date_joined?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type auth_userUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    password?: StringFieldUpdateOperationsInput | string
    last_login?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_superuser?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    first_name?: StringFieldUpdateOperationsInput | string
    last_name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    is_staff?: BoolFieldUpdateOperationsInput | boolean
    is_active?: BoolFieldUpdateOperationsInput | boolean
    date_joined?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type auth_userCreateManyInput = {
    id?: number
    password: string
    last_login?: Date | string | null
    is_superuser: boolean
    username: string
    first_name: string
    last_name: string
    email: string
    is_staff: boolean
    is_active: boolean
    date_joined: Date | string
  }

  export type auth_userUpdateManyMutationInput = {
    password?: StringFieldUpdateOperationsInput | string
    last_login?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_superuser?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    first_name?: StringFieldUpdateOperationsInput | string
    last_name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    is_staff?: BoolFieldUpdateOperationsInput | boolean
    is_active?: BoolFieldUpdateOperationsInput | boolean
    date_joined?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type auth_userUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    password?: StringFieldUpdateOperationsInput | string
    last_login?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    is_superuser?: BoolFieldUpdateOperationsInput | boolean
    username?: StringFieldUpdateOperationsInput | string
    first_name?: StringFieldUpdateOperationsInput | string
    last_name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    is_staff?: BoolFieldUpdateOperationsInput | boolean
    is_active?: BoolFieldUpdateOperationsInput | boolean
    date_joined?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SchoolClassCreateInput = {
    id?: bigint | number
    class_name: string
    section: string
    students?: StudentCreateNestedManyWithoutSchool_classInput
    exam_classes?: ExamClassCreateNestedManyWithoutSchool_classInput
  }

  export type SchoolClassUncheckedCreateInput = {
    id?: bigint | number
    class_name: string
    section: string
    students?: StudentUncheckedCreateNestedManyWithoutSchool_classInput
    exam_classes?: ExamClassUncheckedCreateNestedManyWithoutSchool_classInput
  }

  export type SchoolClassUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
    students?: StudentUpdateManyWithoutSchool_classNestedInput
    exam_classes?: ExamClassUpdateManyWithoutSchool_classNestedInput
  }

  export type SchoolClassUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
    students?: StudentUncheckedUpdateManyWithoutSchool_classNestedInput
    exam_classes?: ExamClassUncheckedUpdateManyWithoutSchool_classNestedInput
  }

  export type SchoolClassCreateManyInput = {
    id?: bigint | number
    class_name: string
    section: string
  }

  export type SchoolClassUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
  }

  export type SchoolClassUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
  }

  export type StudentCreateInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class: SchoolClassCreateNestedOneWithoutStudentsInput
    registrations?: ExamRegistrationCreateNestedManyWithoutStudentInput
    allocations?: AllocationCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class_id: bigint | number
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutStudentInput
    allocations?: AllocationUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class?: SchoolClassUpdateOneRequiredWithoutStudentsNestedInput
    registrations?: ExamRegistrationUpdateManyWithoutStudentNestedInput
    allocations?: AllocationUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutStudentNestedInput
    allocations?: AllocationUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateManyInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class_id: bigint | number
  }

  export type StudentUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
  }

  export type StudentUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type RoomCreateInput = {
    id?: bigint | number
    room_name: string
    benches?: BenchCreateNestedManyWithoutRoomInput
  }

  export type RoomUncheckedCreateInput = {
    id?: bigint | number
    room_name: string
    benches?: BenchUncheckedCreateNestedManyWithoutRoomInput
  }

  export type RoomUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    room_name?: StringFieldUpdateOperationsInput | string
    benches?: BenchUpdateManyWithoutRoomNestedInput
  }

  export type RoomUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    room_name?: StringFieldUpdateOperationsInput | string
    benches?: BenchUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type RoomCreateManyInput = {
    id?: bigint | number
    room_name: string
  }

  export type RoomUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    room_name?: StringFieldUpdateOperationsInput | string
  }

  export type RoomUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    room_name?: StringFieldUpdateOperationsInput | string
  }

  export type BenchCreateInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room: RoomCreateNestedOneWithoutBenchesInput
    allocations?: AllocationCreateNestedManyWithoutBenchInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutBenchInput
  }

  export type BenchUncheckedCreateInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room_id: bigint | number
    allocations?: AllocationUncheckedCreateNestedManyWithoutBenchInput
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutBenchInput
  }

  export type BenchUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room?: RoomUpdateOneRequiredWithoutBenchesNestedInput
    allocations?: AllocationUpdateManyWithoutBenchNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutBenchNestedInput
  }

  export type BenchUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room_id?: BigIntFieldUpdateOperationsInput | bigint | number
    allocations?: AllocationUncheckedUpdateManyWithoutBenchNestedInput
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutBenchNestedInput
  }

  export type BenchCreateManyInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room_id: bigint | number
  }

  export type BenchUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type BenchUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamCreateInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationCreateNestedManyWithoutExamInput
    allocations?: AllocationCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutExamInput
    allocations?: AllocationUncheckedCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUpdateManyWithoutExamNestedInput
    allocations?: AllocationUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutExamNestedInput
    allocations?: AllocationUncheckedUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUncheckedUpdateManyWithoutExamNestedInput
  }

  export type ExamCreateManyInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
  }

  export type ExamUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExamUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ExamBenchOverrideCreateInput = {
    id?: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
    exam: ExamCreateNestedOneWithoutBench_overridesInput
    bench: BenchCreateNestedOneWithoutBench_overridesInput
  }

  export type ExamBenchOverrideUncheckedCreateInput = {
    id?: bigint | number
    exam_id: bigint | number
    bench_id: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExamBenchOverrideUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    exam?: ExamUpdateOneRequiredWithoutBench_overridesNestedInput
    bench?: BenchUpdateOneRequiredWithoutBench_overridesNestedInput
  }

  export type ExamBenchOverrideUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamBenchOverrideCreateManyInput = {
    id?: bigint | number
    exam_id: bigint | number
    bench_id: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExamBenchOverrideUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamBenchOverrideUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamClassCreateInput = {
    id?: bigint | number
    exam: ExamCreateNestedOneWithoutExam_classesInput
    school_class: SchoolClassCreateNestedOneWithoutExam_classesInput
  }

  export type ExamClassUncheckedCreateInput = {
    id?: bigint | number
    exam_id: bigint | number
    school_class_id: bigint | number
  }

  export type ExamClassUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam?: ExamUpdateOneRequiredWithoutExam_classesNestedInput
    school_class?: SchoolClassUpdateOneRequiredWithoutExam_classesNestedInput
  }

  export type ExamClassUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamClassCreateManyInput = {
    id?: bigint | number
    exam_id: bigint | number
    school_class_id: bigint | number
  }

  export type ExamClassUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamClassUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamRegistrationCreateInput = {
    id?: bigint | number
    exam: ExamCreateNestedOneWithoutRegistrationsInput
    student: StudentCreateNestedOneWithoutRegistrationsInput
  }

  export type ExamRegistrationUncheckedCreateInput = {
    id?: bigint | number
    exam_id: bigint | number
    student_id: bigint | number
  }

  export type ExamRegistrationUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam?: ExamUpdateOneRequiredWithoutRegistrationsNestedInput
    student?: StudentUpdateOneRequiredWithoutRegistrationsNestedInput
  }

  export type ExamRegistrationUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamRegistrationCreateManyInput = {
    id?: bigint | number
    exam_id: bigint | number
    student_id: bigint | number
  }

  export type ExamRegistrationUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamRegistrationUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationCreateInput = {
    id?: bigint | number
    seat_number: number
    exam: ExamCreateNestedOneWithoutAllocationsInput
    student: StudentCreateNestedOneWithoutAllocationsInput
    bench: BenchCreateNestedOneWithoutAllocationsInput
  }

  export type AllocationUncheckedCreateInput = {
    id?: bigint | number
    seat_number: number
    exam_id: bigint | number
    student_id: bigint | number
    bench_id: bigint | number
  }

  export type AllocationUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam?: ExamUpdateOneRequiredWithoutAllocationsNestedInput
    student?: StudentUpdateOneRequiredWithoutAllocationsNestedInput
    bench?: BenchUpdateOneRequiredWithoutAllocationsNestedInput
  }

  export type AllocationUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationCreateManyInput = {
    id?: bigint | number
    seat_number: number
    exam_id: bigint | number
    student_id: bigint | number
    bench_id: bigint | number
  }

  export type AllocationUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
  }

  export type AllocationUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type auth_userCountOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    last_login?: SortOrder
    is_superuser?: SortOrder
    username?: SortOrder
    first_name?: SortOrder
    last_name?: SortOrder
    email?: SortOrder
    is_staff?: SortOrder
    is_active?: SortOrder
    date_joined?: SortOrder
  }

  export type auth_userAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type auth_userMaxOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    last_login?: SortOrder
    is_superuser?: SortOrder
    username?: SortOrder
    first_name?: SortOrder
    last_name?: SortOrder
    email?: SortOrder
    is_staff?: SortOrder
    is_active?: SortOrder
    date_joined?: SortOrder
  }

  export type auth_userMinOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    last_login?: SortOrder
    is_superuser?: SortOrder
    username?: SortOrder
    first_name?: SortOrder
    last_name?: SortOrder
    email?: SortOrder
    is_staff?: SortOrder
    is_active?: SortOrder
    date_joined?: SortOrder
  }

  export type auth_userSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type StudentListRelationFilter = {
    every?: StudentWhereInput
    some?: StudentWhereInput
    none?: StudentWhereInput
  }

  export type ExamClassListRelationFilter = {
    every?: ExamClassWhereInput
    some?: ExamClassWhereInput
    none?: ExamClassWhereInput
  }

  export type StudentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExamClassOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SchoolClassCountOrderByAggregateInput = {
    id?: SortOrder
    class_name?: SortOrder
    section?: SortOrder
  }

  export type SchoolClassAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type SchoolClassMaxOrderByAggregateInput = {
    id?: SortOrder
    class_name?: SortOrder
    section?: SortOrder
  }

  export type SchoolClassMinOrderByAggregateInput = {
    id?: SortOrder
    class_name?: SortOrder
    section?: SortOrder
  }

  export type SchoolClassSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type SchoolClassScalarRelationFilter = {
    is?: SchoolClassWhereInput
    isNot?: SchoolClassWhereInput
  }

  export type ExamRegistrationListRelationFilter = {
    every?: ExamRegistrationWhereInput
    some?: ExamRegistrationWhereInput
    none?: ExamRegistrationWhereInput
  }

  export type AllocationListRelationFilter = {
    every?: AllocationWhereInput
    some?: AllocationWhereInput
    none?: AllocationWhereInput
  }

  export type ExamRegistrationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AllocationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentSchool_class_idRoll_numberCompoundUniqueInput = {
    school_class_id: bigint | number
    roll_number: string
  }

  export type StudentCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    roll_number?: SortOrder
    identification_mode?: SortOrder
    school_class_id?: SortOrder
  }

  export type StudentAvgOrderByAggregateInput = {
    id?: SortOrder
    school_class_id?: SortOrder
  }

  export type StudentMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    roll_number?: SortOrder
    identification_mode?: SortOrder
    school_class_id?: SortOrder
  }

  export type StudentMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    roll_number?: SortOrder
    identification_mode?: SortOrder
    school_class_id?: SortOrder
  }

  export type StudentSumOrderByAggregateInput = {
    id?: SortOrder
    school_class_id?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BenchListRelationFilter = {
    every?: BenchWhereInput
    some?: BenchWhereInput
    none?: BenchWhereInput
  }

  export type BenchOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoomCountOrderByAggregateInput = {
    id?: SortOrder
    room_name?: SortOrder
  }

  export type RoomAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoomMaxOrderByAggregateInput = {
    id?: SortOrder
    room_name?: SortOrder
  }

  export type RoomMinOrderByAggregateInput = {
    id?: SortOrder
    room_name?: SortOrder
  }

  export type RoomSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoomScalarRelationFilter = {
    is?: RoomWhereInput
    isNot?: RoomWhereInput
  }

  export type ExamBenchOverrideListRelationFilter = {
    every?: ExamBenchOverrideWhereInput
    some?: ExamBenchOverrideWhereInput
    none?: ExamBenchOverrideWhereInput
  }

  export type ExamBenchOverrideOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BenchRoom_idBench_numberCompoundUniqueInput = {
    room_id: bigint | number
    bench_number: number
  }

  export type BenchCountOrderByAggregateInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
  }

  export type BenchAvgOrderByAggregateInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
  }

  export type BenchMaxOrderByAggregateInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
  }

  export type BenchMinOrderByAggregateInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
  }

  export type BenchSumOrderByAggregateInput = {
    id?: SortOrder
    bench_number?: SortOrder
    capacity?: SortOrder
    room_id?: SortOrder
  }

  export type ExamCountOrderByAggregateInput = {
    id?: SortOrder
    subject?: SortOrder
    exam_date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    session?: SortOrder
  }

  export type ExamAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ExamMaxOrderByAggregateInput = {
    id?: SortOrder
    subject?: SortOrder
    exam_date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    session?: SortOrder
  }

  export type ExamMinOrderByAggregateInput = {
    id?: SortOrder
    subject?: SortOrder
    exam_date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    session?: SortOrder
  }

  export type ExamSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ExamScalarRelationFilter = {
    is?: ExamWhereInput
    isNot?: ExamWhereInput
  }

  export type BenchScalarRelationFilter = {
    is?: BenchWhereInput
    isNot?: BenchWhereInput
  }

  export type ExamBenchOverrideExam_idBench_idCompoundUniqueInput = {
    exam_id: bigint | number
    bench_id: bigint | number
  }

  export type ExamBenchOverrideCountOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ExamBenchOverrideAvgOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
  }

  export type ExamBenchOverrideMaxOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ExamBenchOverrideMinOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type ExamBenchOverrideSumOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    bench_id?: SortOrder
    override_capacity?: SortOrder
  }

  export type ExamClassExam_idSchool_class_idCompoundUniqueInput = {
    exam_id: bigint | number
    school_class_id: bigint | number
  }

  export type ExamClassCountOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
  }

  export type ExamClassAvgOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
  }

  export type ExamClassMaxOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
  }

  export type ExamClassMinOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
  }

  export type ExamClassSumOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    school_class_id?: SortOrder
  }

  export type StudentScalarRelationFilter = {
    is?: StudentWhereInput
    isNot?: StudentWhereInput
  }

  export type ExamRegistrationExam_idStudent_idCompoundUniqueInput = {
    exam_id: bigint | number
    student_id: bigint | number
  }

  export type ExamRegistrationCountOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
  }

  export type ExamRegistrationAvgOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
  }

  export type ExamRegistrationMaxOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
  }

  export type ExamRegistrationMinOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
  }

  export type ExamRegistrationSumOrderByAggregateInput = {
    id?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
  }

  export type AllocationExam_idStudent_idCompoundUniqueInput = {
    exam_id: bigint | number
    student_id: bigint | number
  }

  export type AllocationExam_idBench_idSeat_numberCompoundUniqueInput = {
    exam_id: bigint | number
    bench_id: bigint | number
    seat_number: number
  }

  export type AllocationCountOrderByAggregateInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
  }

  export type AllocationAvgOrderByAggregateInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
  }

  export type AllocationMaxOrderByAggregateInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
  }

  export type AllocationMinOrderByAggregateInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
  }

  export type AllocationSumOrderByAggregateInput = {
    id?: SortOrder
    seat_number?: SortOrder
    exam_id?: SortOrder
    student_id?: SortOrder
    bench_id?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StudentCreateNestedManyWithoutSchool_classInput = {
    create?: XOR<StudentCreateWithoutSchool_classInput, StudentUncheckedCreateWithoutSchool_classInput> | StudentCreateWithoutSchool_classInput[] | StudentUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutSchool_classInput | StudentCreateOrConnectWithoutSchool_classInput[]
    createMany?: StudentCreateManySchool_classInputEnvelope
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
  }

  export type ExamClassCreateNestedManyWithoutSchool_classInput = {
    create?: XOR<ExamClassCreateWithoutSchool_classInput, ExamClassUncheckedCreateWithoutSchool_classInput> | ExamClassCreateWithoutSchool_classInput[] | ExamClassUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutSchool_classInput | ExamClassCreateOrConnectWithoutSchool_classInput[]
    createMany?: ExamClassCreateManySchool_classInputEnvelope
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
  }

  export type StudentUncheckedCreateNestedManyWithoutSchool_classInput = {
    create?: XOR<StudentCreateWithoutSchool_classInput, StudentUncheckedCreateWithoutSchool_classInput> | StudentCreateWithoutSchool_classInput[] | StudentUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutSchool_classInput | StudentCreateOrConnectWithoutSchool_classInput[]
    createMany?: StudentCreateManySchool_classInputEnvelope
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
  }

  export type ExamClassUncheckedCreateNestedManyWithoutSchool_classInput = {
    create?: XOR<ExamClassCreateWithoutSchool_classInput, ExamClassUncheckedCreateWithoutSchool_classInput> | ExamClassCreateWithoutSchool_classInput[] | ExamClassUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutSchool_classInput | ExamClassCreateOrConnectWithoutSchool_classInput[]
    createMany?: ExamClassCreateManySchool_classInputEnvelope
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type StudentUpdateManyWithoutSchool_classNestedInput = {
    create?: XOR<StudentCreateWithoutSchool_classInput, StudentUncheckedCreateWithoutSchool_classInput> | StudentCreateWithoutSchool_classInput[] | StudentUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutSchool_classInput | StudentCreateOrConnectWithoutSchool_classInput[]
    upsert?: StudentUpsertWithWhereUniqueWithoutSchool_classInput | StudentUpsertWithWhereUniqueWithoutSchool_classInput[]
    createMany?: StudentCreateManySchool_classInputEnvelope
    set?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    disconnect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    delete?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    update?: StudentUpdateWithWhereUniqueWithoutSchool_classInput | StudentUpdateWithWhereUniqueWithoutSchool_classInput[]
    updateMany?: StudentUpdateManyWithWhereWithoutSchool_classInput | StudentUpdateManyWithWhereWithoutSchool_classInput[]
    deleteMany?: StudentScalarWhereInput | StudentScalarWhereInput[]
  }

  export type ExamClassUpdateManyWithoutSchool_classNestedInput = {
    create?: XOR<ExamClassCreateWithoutSchool_classInput, ExamClassUncheckedCreateWithoutSchool_classInput> | ExamClassCreateWithoutSchool_classInput[] | ExamClassUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutSchool_classInput | ExamClassCreateOrConnectWithoutSchool_classInput[]
    upsert?: ExamClassUpsertWithWhereUniqueWithoutSchool_classInput | ExamClassUpsertWithWhereUniqueWithoutSchool_classInput[]
    createMany?: ExamClassCreateManySchool_classInputEnvelope
    set?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    disconnect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    delete?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    update?: ExamClassUpdateWithWhereUniqueWithoutSchool_classInput | ExamClassUpdateWithWhereUniqueWithoutSchool_classInput[]
    updateMany?: ExamClassUpdateManyWithWhereWithoutSchool_classInput | ExamClassUpdateManyWithWhereWithoutSchool_classInput[]
    deleteMany?: ExamClassScalarWhereInput | ExamClassScalarWhereInput[]
  }

  export type StudentUncheckedUpdateManyWithoutSchool_classNestedInput = {
    create?: XOR<StudentCreateWithoutSchool_classInput, StudentUncheckedCreateWithoutSchool_classInput> | StudentCreateWithoutSchool_classInput[] | StudentUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: StudentCreateOrConnectWithoutSchool_classInput | StudentCreateOrConnectWithoutSchool_classInput[]
    upsert?: StudentUpsertWithWhereUniqueWithoutSchool_classInput | StudentUpsertWithWhereUniqueWithoutSchool_classInput[]
    createMany?: StudentCreateManySchool_classInputEnvelope
    set?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    disconnect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    delete?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    connect?: StudentWhereUniqueInput | StudentWhereUniqueInput[]
    update?: StudentUpdateWithWhereUniqueWithoutSchool_classInput | StudentUpdateWithWhereUniqueWithoutSchool_classInput[]
    updateMany?: StudentUpdateManyWithWhereWithoutSchool_classInput | StudentUpdateManyWithWhereWithoutSchool_classInput[]
    deleteMany?: StudentScalarWhereInput | StudentScalarWhereInput[]
  }

  export type ExamClassUncheckedUpdateManyWithoutSchool_classNestedInput = {
    create?: XOR<ExamClassCreateWithoutSchool_classInput, ExamClassUncheckedCreateWithoutSchool_classInput> | ExamClassCreateWithoutSchool_classInput[] | ExamClassUncheckedCreateWithoutSchool_classInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutSchool_classInput | ExamClassCreateOrConnectWithoutSchool_classInput[]
    upsert?: ExamClassUpsertWithWhereUniqueWithoutSchool_classInput | ExamClassUpsertWithWhereUniqueWithoutSchool_classInput[]
    createMany?: ExamClassCreateManySchool_classInputEnvelope
    set?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    disconnect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    delete?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    update?: ExamClassUpdateWithWhereUniqueWithoutSchool_classInput | ExamClassUpdateWithWhereUniqueWithoutSchool_classInput[]
    updateMany?: ExamClassUpdateManyWithWhereWithoutSchool_classInput | ExamClassUpdateManyWithWhereWithoutSchool_classInput[]
    deleteMany?: ExamClassScalarWhereInput | ExamClassScalarWhereInput[]
  }

  export type SchoolClassCreateNestedOneWithoutStudentsInput = {
    create?: XOR<SchoolClassCreateWithoutStudentsInput, SchoolClassUncheckedCreateWithoutStudentsInput>
    connectOrCreate?: SchoolClassCreateOrConnectWithoutStudentsInput
    connect?: SchoolClassWhereUniqueInput
  }

  export type ExamRegistrationCreateNestedManyWithoutStudentInput = {
    create?: XOR<ExamRegistrationCreateWithoutStudentInput, ExamRegistrationUncheckedCreateWithoutStudentInput> | ExamRegistrationCreateWithoutStudentInput[] | ExamRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutStudentInput | ExamRegistrationCreateOrConnectWithoutStudentInput[]
    createMany?: ExamRegistrationCreateManyStudentInputEnvelope
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
  }

  export type AllocationCreateNestedManyWithoutStudentInput = {
    create?: XOR<AllocationCreateWithoutStudentInput, AllocationUncheckedCreateWithoutStudentInput> | AllocationCreateWithoutStudentInput[] | AllocationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutStudentInput | AllocationCreateOrConnectWithoutStudentInput[]
    createMany?: AllocationCreateManyStudentInputEnvelope
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
  }

  export type ExamRegistrationUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<ExamRegistrationCreateWithoutStudentInput, ExamRegistrationUncheckedCreateWithoutStudentInput> | ExamRegistrationCreateWithoutStudentInput[] | ExamRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutStudentInput | ExamRegistrationCreateOrConnectWithoutStudentInput[]
    createMany?: ExamRegistrationCreateManyStudentInputEnvelope
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
  }

  export type AllocationUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<AllocationCreateWithoutStudentInput, AllocationUncheckedCreateWithoutStudentInput> | AllocationCreateWithoutStudentInput[] | AllocationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutStudentInput | AllocationCreateOrConnectWithoutStudentInput[]
    createMany?: AllocationCreateManyStudentInputEnvelope
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type SchoolClassUpdateOneRequiredWithoutStudentsNestedInput = {
    create?: XOR<SchoolClassCreateWithoutStudentsInput, SchoolClassUncheckedCreateWithoutStudentsInput>
    connectOrCreate?: SchoolClassCreateOrConnectWithoutStudentsInput
    upsert?: SchoolClassUpsertWithoutStudentsInput
    connect?: SchoolClassWhereUniqueInput
    update?: XOR<XOR<SchoolClassUpdateToOneWithWhereWithoutStudentsInput, SchoolClassUpdateWithoutStudentsInput>, SchoolClassUncheckedUpdateWithoutStudentsInput>
  }

  export type ExamRegistrationUpdateManyWithoutStudentNestedInput = {
    create?: XOR<ExamRegistrationCreateWithoutStudentInput, ExamRegistrationUncheckedCreateWithoutStudentInput> | ExamRegistrationCreateWithoutStudentInput[] | ExamRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutStudentInput | ExamRegistrationCreateOrConnectWithoutStudentInput[]
    upsert?: ExamRegistrationUpsertWithWhereUniqueWithoutStudentInput | ExamRegistrationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: ExamRegistrationCreateManyStudentInputEnvelope
    set?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    disconnect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    delete?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    update?: ExamRegistrationUpdateWithWhereUniqueWithoutStudentInput | ExamRegistrationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: ExamRegistrationUpdateManyWithWhereWithoutStudentInput | ExamRegistrationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: ExamRegistrationScalarWhereInput | ExamRegistrationScalarWhereInput[]
  }

  export type AllocationUpdateManyWithoutStudentNestedInput = {
    create?: XOR<AllocationCreateWithoutStudentInput, AllocationUncheckedCreateWithoutStudentInput> | AllocationCreateWithoutStudentInput[] | AllocationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutStudentInput | AllocationCreateOrConnectWithoutStudentInput[]
    upsert?: AllocationUpsertWithWhereUniqueWithoutStudentInput | AllocationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: AllocationCreateManyStudentInputEnvelope
    set?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    disconnect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    delete?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    update?: AllocationUpdateWithWhereUniqueWithoutStudentInput | AllocationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: AllocationUpdateManyWithWhereWithoutStudentInput | AllocationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
  }

  export type ExamRegistrationUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<ExamRegistrationCreateWithoutStudentInput, ExamRegistrationUncheckedCreateWithoutStudentInput> | ExamRegistrationCreateWithoutStudentInput[] | ExamRegistrationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutStudentInput | ExamRegistrationCreateOrConnectWithoutStudentInput[]
    upsert?: ExamRegistrationUpsertWithWhereUniqueWithoutStudentInput | ExamRegistrationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: ExamRegistrationCreateManyStudentInputEnvelope
    set?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    disconnect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    delete?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    update?: ExamRegistrationUpdateWithWhereUniqueWithoutStudentInput | ExamRegistrationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: ExamRegistrationUpdateManyWithWhereWithoutStudentInput | ExamRegistrationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: ExamRegistrationScalarWhereInput | ExamRegistrationScalarWhereInput[]
  }

  export type AllocationUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<AllocationCreateWithoutStudentInput, AllocationUncheckedCreateWithoutStudentInput> | AllocationCreateWithoutStudentInput[] | AllocationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutStudentInput | AllocationCreateOrConnectWithoutStudentInput[]
    upsert?: AllocationUpsertWithWhereUniqueWithoutStudentInput | AllocationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: AllocationCreateManyStudentInputEnvelope
    set?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    disconnect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    delete?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    update?: AllocationUpdateWithWhereUniqueWithoutStudentInput | AllocationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: AllocationUpdateManyWithWhereWithoutStudentInput | AllocationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
  }

  export type BenchCreateNestedManyWithoutRoomInput = {
    create?: XOR<BenchCreateWithoutRoomInput, BenchUncheckedCreateWithoutRoomInput> | BenchCreateWithoutRoomInput[] | BenchUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: BenchCreateOrConnectWithoutRoomInput | BenchCreateOrConnectWithoutRoomInput[]
    createMany?: BenchCreateManyRoomInputEnvelope
    connect?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
  }

  export type BenchUncheckedCreateNestedManyWithoutRoomInput = {
    create?: XOR<BenchCreateWithoutRoomInput, BenchUncheckedCreateWithoutRoomInput> | BenchCreateWithoutRoomInput[] | BenchUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: BenchCreateOrConnectWithoutRoomInput | BenchCreateOrConnectWithoutRoomInput[]
    createMany?: BenchCreateManyRoomInputEnvelope
    connect?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
  }

  export type BenchUpdateManyWithoutRoomNestedInput = {
    create?: XOR<BenchCreateWithoutRoomInput, BenchUncheckedCreateWithoutRoomInput> | BenchCreateWithoutRoomInput[] | BenchUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: BenchCreateOrConnectWithoutRoomInput | BenchCreateOrConnectWithoutRoomInput[]
    upsert?: BenchUpsertWithWhereUniqueWithoutRoomInput | BenchUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: BenchCreateManyRoomInputEnvelope
    set?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    disconnect?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    delete?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    connect?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    update?: BenchUpdateWithWhereUniqueWithoutRoomInput | BenchUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: BenchUpdateManyWithWhereWithoutRoomInput | BenchUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: BenchScalarWhereInput | BenchScalarWhereInput[]
  }

  export type BenchUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: XOR<BenchCreateWithoutRoomInput, BenchUncheckedCreateWithoutRoomInput> | BenchCreateWithoutRoomInput[] | BenchUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: BenchCreateOrConnectWithoutRoomInput | BenchCreateOrConnectWithoutRoomInput[]
    upsert?: BenchUpsertWithWhereUniqueWithoutRoomInput | BenchUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: BenchCreateManyRoomInputEnvelope
    set?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    disconnect?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    delete?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    connect?: BenchWhereUniqueInput | BenchWhereUniqueInput[]
    update?: BenchUpdateWithWhereUniqueWithoutRoomInput | BenchUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: BenchUpdateManyWithWhereWithoutRoomInput | BenchUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: BenchScalarWhereInput | BenchScalarWhereInput[]
  }

  export type RoomCreateNestedOneWithoutBenchesInput = {
    create?: XOR<RoomCreateWithoutBenchesInput, RoomUncheckedCreateWithoutBenchesInput>
    connectOrCreate?: RoomCreateOrConnectWithoutBenchesInput
    connect?: RoomWhereUniqueInput
  }

  export type AllocationCreateNestedManyWithoutBenchInput = {
    create?: XOR<AllocationCreateWithoutBenchInput, AllocationUncheckedCreateWithoutBenchInput> | AllocationCreateWithoutBenchInput[] | AllocationUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutBenchInput | AllocationCreateOrConnectWithoutBenchInput[]
    createMany?: AllocationCreateManyBenchInputEnvelope
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
  }

  export type ExamBenchOverrideCreateNestedManyWithoutBenchInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutBenchInput, ExamBenchOverrideUncheckedCreateWithoutBenchInput> | ExamBenchOverrideCreateWithoutBenchInput[] | ExamBenchOverrideUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutBenchInput | ExamBenchOverrideCreateOrConnectWithoutBenchInput[]
    createMany?: ExamBenchOverrideCreateManyBenchInputEnvelope
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
  }

  export type AllocationUncheckedCreateNestedManyWithoutBenchInput = {
    create?: XOR<AllocationCreateWithoutBenchInput, AllocationUncheckedCreateWithoutBenchInput> | AllocationCreateWithoutBenchInput[] | AllocationUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutBenchInput | AllocationCreateOrConnectWithoutBenchInput[]
    createMany?: AllocationCreateManyBenchInputEnvelope
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
  }

  export type ExamBenchOverrideUncheckedCreateNestedManyWithoutBenchInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutBenchInput, ExamBenchOverrideUncheckedCreateWithoutBenchInput> | ExamBenchOverrideCreateWithoutBenchInput[] | ExamBenchOverrideUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutBenchInput | ExamBenchOverrideCreateOrConnectWithoutBenchInput[]
    createMany?: ExamBenchOverrideCreateManyBenchInputEnvelope
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
  }

  export type RoomUpdateOneRequiredWithoutBenchesNestedInput = {
    create?: XOR<RoomCreateWithoutBenchesInput, RoomUncheckedCreateWithoutBenchesInput>
    connectOrCreate?: RoomCreateOrConnectWithoutBenchesInput
    upsert?: RoomUpsertWithoutBenchesInput
    connect?: RoomWhereUniqueInput
    update?: XOR<XOR<RoomUpdateToOneWithWhereWithoutBenchesInput, RoomUpdateWithoutBenchesInput>, RoomUncheckedUpdateWithoutBenchesInput>
  }

  export type AllocationUpdateManyWithoutBenchNestedInput = {
    create?: XOR<AllocationCreateWithoutBenchInput, AllocationUncheckedCreateWithoutBenchInput> | AllocationCreateWithoutBenchInput[] | AllocationUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutBenchInput | AllocationCreateOrConnectWithoutBenchInput[]
    upsert?: AllocationUpsertWithWhereUniqueWithoutBenchInput | AllocationUpsertWithWhereUniqueWithoutBenchInput[]
    createMany?: AllocationCreateManyBenchInputEnvelope
    set?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    disconnect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    delete?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    update?: AllocationUpdateWithWhereUniqueWithoutBenchInput | AllocationUpdateWithWhereUniqueWithoutBenchInput[]
    updateMany?: AllocationUpdateManyWithWhereWithoutBenchInput | AllocationUpdateManyWithWhereWithoutBenchInput[]
    deleteMany?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
  }

  export type ExamBenchOverrideUpdateManyWithoutBenchNestedInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutBenchInput, ExamBenchOverrideUncheckedCreateWithoutBenchInput> | ExamBenchOverrideCreateWithoutBenchInput[] | ExamBenchOverrideUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutBenchInput | ExamBenchOverrideCreateOrConnectWithoutBenchInput[]
    upsert?: ExamBenchOverrideUpsertWithWhereUniqueWithoutBenchInput | ExamBenchOverrideUpsertWithWhereUniqueWithoutBenchInput[]
    createMany?: ExamBenchOverrideCreateManyBenchInputEnvelope
    set?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    disconnect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    delete?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    update?: ExamBenchOverrideUpdateWithWhereUniqueWithoutBenchInput | ExamBenchOverrideUpdateWithWhereUniqueWithoutBenchInput[]
    updateMany?: ExamBenchOverrideUpdateManyWithWhereWithoutBenchInput | ExamBenchOverrideUpdateManyWithWhereWithoutBenchInput[]
    deleteMany?: ExamBenchOverrideScalarWhereInput | ExamBenchOverrideScalarWhereInput[]
  }

  export type AllocationUncheckedUpdateManyWithoutBenchNestedInput = {
    create?: XOR<AllocationCreateWithoutBenchInput, AllocationUncheckedCreateWithoutBenchInput> | AllocationCreateWithoutBenchInput[] | AllocationUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutBenchInput | AllocationCreateOrConnectWithoutBenchInput[]
    upsert?: AllocationUpsertWithWhereUniqueWithoutBenchInput | AllocationUpsertWithWhereUniqueWithoutBenchInput[]
    createMany?: AllocationCreateManyBenchInputEnvelope
    set?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    disconnect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    delete?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    update?: AllocationUpdateWithWhereUniqueWithoutBenchInput | AllocationUpdateWithWhereUniqueWithoutBenchInput[]
    updateMany?: AllocationUpdateManyWithWhereWithoutBenchInput | AllocationUpdateManyWithWhereWithoutBenchInput[]
    deleteMany?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
  }

  export type ExamBenchOverrideUncheckedUpdateManyWithoutBenchNestedInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutBenchInput, ExamBenchOverrideUncheckedCreateWithoutBenchInput> | ExamBenchOverrideCreateWithoutBenchInput[] | ExamBenchOverrideUncheckedCreateWithoutBenchInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutBenchInput | ExamBenchOverrideCreateOrConnectWithoutBenchInput[]
    upsert?: ExamBenchOverrideUpsertWithWhereUniqueWithoutBenchInput | ExamBenchOverrideUpsertWithWhereUniqueWithoutBenchInput[]
    createMany?: ExamBenchOverrideCreateManyBenchInputEnvelope
    set?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    disconnect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    delete?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    update?: ExamBenchOverrideUpdateWithWhereUniqueWithoutBenchInput | ExamBenchOverrideUpdateWithWhereUniqueWithoutBenchInput[]
    updateMany?: ExamBenchOverrideUpdateManyWithWhereWithoutBenchInput | ExamBenchOverrideUpdateManyWithWhereWithoutBenchInput[]
    deleteMany?: ExamBenchOverrideScalarWhereInput | ExamBenchOverrideScalarWhereInput[]
  }

  export type ExamRegistrationCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamRegistrationCreateWithoutExamInput, ExamRegistrationUncheckedCreateWithoutExamInput> | ExamRegistrationCreateWithoutExamInput[] | ExamRegistrationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutExamInput | ExamRegistrationCreateOrConnectWithoutExamInput[]
    createMany?: ExamRegistrationCreateManyExamInputEnvelope
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
  }

  export type AllocationCreateNestedManyWithoutExamInput = {
    create?: XOR<AllocationCreateWithoutExamInput, AllocationUncheckedCreateWithoutExamInput> | AllocationCreateWithoutExamInput[] | AllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutExamInput | AllocationCreateOrConnectWithoutExamInput[]
    createMany?: AllocationCreateManyExamInputEnvelope
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
  }

  export type ExamBenchOverrideCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutExamInput, ExamBenchOverrideUncheckedCreateWithoutExamInput> | ExamBenchOverrideCreateWithoutExamInput[] | ExamBenchOverrideUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutExamInput | ExamBenchOverrideCreateOrConnectWithoutExamInput[]
    createMany?: ExamBenchOverrideCreateManyExamInputEnvelope
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
  }

  export type ExamClassCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamClassCreateWithoutExamInput, ExamClassUncheckedCreateWithoutExamInput> | ExamClassCreateWithoutExamInput[] | ExamClassUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutExamInput | ExamClassCreateOrConnectWithoutExamInput[]
    createMany?: ExamClassCreateManyExamInputEnvelope
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
  }

  export type ExamRegistrationUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamRegistrationCreateWithoutExamInput, ExamRegistrationUncheckedCreateWithoutExamInput> | ExamRegistrationCreateWithoutExamInput[] | ExamRegistrationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutExamInput | ExamRegistrationCreateOrConnectWithoutExamInput[]
    createMany?: ExamRegistrationCreateManyExamInputEnvelope
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
  }

  export type AllocationUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<AllocationCreateWithoutExamInput, AllocationUncheckedCreateWithoutExamInput> | AllocationCreateWithoutExamInput[] | AllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutExamInput | AllocationCreateOrConnectWithoutExamInput[]
    createMany?: AllocationCreateManyExamInputEnvelope
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
  }

  export type ExamBenchOverrideUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutExamInput, ExamBenchOverrideUncheckedCreateWithoutExamInput> | ExamBenchOverrideCreateWithoutExamInput[] | ExamBenchOverrideUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutExamInput | ExamBenchOverrideCreateOrConnectWithoutExamInput[]
    createMany?: ExamBenchOverrideCreateManyExamInputEnvelope
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
  }

  export type ExamClassUncheckedCreateNestedManyWithoutExamInput = {
    create?: XOR<ExamClassCreateWithoutExamInput, ExamClassUncheckedCreateWithoutExamInput> | ExamClassCreateWithoutExamInput[] | ExamClassUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutExamInput | ExamClassCreateOrConnectWithoutExamInput[]
    createMany?: ExamClassCreateManyExamInputEnvelope
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
  }

  export type ExamRegistrationUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamRegistrationCreateWithoutExamInput, ExamRegistrationUncheckedCreateWithoutExamInput> | ExamRegistrationCreateWithoutExamInput[] | ExamRegistrationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutExamInput | ExamRegistrationCreateOrConnectWithoutExamInput[]
    upsert?: ExamRegistrationUpsertWithWhereUniqueWithoutExamInput | ExamRegistrationUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamRegistrationCreateManyExamInputEnvelope
    set?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    disconnect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    delete?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    update?: ExamRegistrationUpdateWithWhereUniqueWithoutExamInput | ExamRegistrationUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamRegistrationUpdateManyWithWhereWithoutExamInput | ExamRegistrationUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamRegistrationScalarWhereInput | ExamRegistrationScalarWhereInput[]
  }

  export type AllocationUpdateManyWithoutExamNestedInput = {
    create?: XOR<AllocationCreateWithoutExamInput, AllocationUncheckedCreateWithoutExamInput> | AllocationCreateWithoutExamInput[] | AllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutExamInput | AllocationCreateOrConnectWithoutExamInput[]
    upsert?: AllocationUpsertWithWhereUniqueWithoutExamInput | AllocationUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: AllocationCreateManyExamInputEnvelope
    set?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    disconnect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    delete?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    update?: AllocationUpdateWithWhereUniqueWithoutExamInput | AllocationUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: AllocationUpdateManyWithWhereWithoutExamInput | AllocationUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
  }

  export type ExamBenchOverrideUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutExamInput, ExamBenchOverrideUncheckedCreateWithoutExamInput> | ExamBenchOverrideCreateWithoutExamInput[] | ExamBenchOverrideUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutExamInput | ExamBenchOverrideCreateOrConnectWithoutExamInput[]
    upsert?: ExamBenchOverrideUpsertWithWhereUniqueWithoutExamInput | ExamBenchOverrideUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamBenchOverrideCreateManyExamInputEnvelope
    set?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    disconnect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    delete?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    update?: ExamBenchOverrideUpdateWithWhereUniqueWithoutExamInput | ExamBenchOverrideUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamBenchOverrideUpdateManyWithWhereWithoutExamInput | ExamBenchOverrideUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamBenchOverrideScalarWhereInput | ExamBenchOverrideScalarWhereInput[]
  }

  export type ExamClassUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamClassCreateWithoutExamInput, ExamClassUncheckedCreateWithoutExamInput> | ExamClassCreateWithoutExamInput[] | ExamClassUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutExamInput | ExamClassCreateOrConnectWithoutExamInput[]
    upsert?: ExamClassUpsertWithWhereUniqueWithoutExamInput | ExamClassUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamClassCreateManyExamInputEnvelope
    set?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    disconnect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    delete?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    update?: ExamClassUpdateWithWhereUniqueWithoutExamInput | ExamClassUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamClassUpdateManyWithWhereWithoutExamInput | ExamClassUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamClassScalarWhereInput | ExamClassScalarWhereInput[]
  }

  export type ExamRegistrationUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamRegistrationCreateWithoutExamInput, ExamRegistrationUncheckedCreateWithoutExamInput> | ExamRegistrationCreateWithoutExamInput[] | ExamRegistrationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamRegistrationCreateOrConnectWithoutExamInput | ExamRegistrationCreateOrConnectWithoutExamInput[]
    upsert?: ExamRegistrationUpsertWithWhereUniqueWithoutExamInput | ExamRegistrationUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamRegistrationCreateManyExamInputEnvelope
    set?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    disconnect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    delete?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    connect?: ExamRegistrationWhereUniqueInput | ExamRegistrationWhereUniqueInput[]
    update?: ExamRegistrationUpdateWithWhereUniqueWithoutExamInput | ExamRegistrationUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamRegistrationUpdateManyWithWhereWithoutExamInput | ExamRegistrationUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamRegistrationScalarWhereInput | ExamRegistrationScalarWhereInput[]
  }

  export type AllocationUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<AllocationCreateWithoutExamInput, AllocationUncheckedCreateWithoutExamInput> | AllocationCreateWithoutExamInput[] | AllocationUncheckedCreateWithoutExamInput[]
    connectOrCreate?: AllocationCreateOrConnectWithoutExamInput | AllocationCreateOrConnectWithoutExamInput[]
    upsert?: AllocationUpsertWithWhereUniqueWithoutExamInput | AllocationUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: AllocationCreateManyExamInputEnvelope
    set?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    disconnect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    delete?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    connect?: AllocationWhereUniqueInput | AllocationWhereUniqueInput[]
    update?: AllocationUpdateWithWhereUniqueWithoutExamInput | AllocationUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: AllocationUpdateManyWithWhereWithoutExamInput | AllocationUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
  }

  export type ExamBenchOverrideUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamBenchOverrideCreateWithoutExamInput, ExamBenchOverrideUncheckedCreateWithoutExamInput> | ExamBenchOverrideCreateWithoutExamInput[] | ExamBenchOverrideUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamBenchOverrideCreateOrConnectWithoutExamInput | ExamBenchOverrideCreateOrConnectWithoutExamInput[]
    upsert?: ExamBenchOverrideUpsertWithWhereUniqueWithoutExamInput | ExamBenchOverrideUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamBenchOverrideCreateManyExamInputEnvelope
    set?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    disconnect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    delete?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    connect?: ExamBenchOverrideWhereUniqueInput | ExamBenchOverrideWhereUniqueInput[]
    update?: ExamBenchOverrideUpdateWithWhereUniqueWithoutExamInput | ExamBenchOverrideUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamBenchOverrideUpdateManyWithWhereWithoutExamInput | ExamBenchOverrideUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamBenchOverrideScalarWhereInput | ExamBenchOverrideScalarWhereInput[]
  }

  export type ExamClassUncheckedUpdateManyWithoutExamNestedInput = {
    create?: XOR<ExamClassCreateWithoutExamInput, ExamClassUncheckedCreateWithoutExamInput> | ExamClassCreateWithoutExamInput[] | ExamClassUncheckedCreateWithoutExamInput[]
    connectOrCreate?: ExamClassCreateOrConnectWithoutExamInput | ExamClassCreateOrConnectWithoutExamInput[]
    upsert?: ExamClassUpsertWithWhereUniqueWithoutExamInput | ExamClassUpsertWithWhereUniqueWithoutExamInput[]
    createMany?: ExamClassCreateManyExamInputEnvelope
    set?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    disconnect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    delete?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    connect?: ExamClassWhereUniqueInput | ExamClassWhereUniqueInput[]
    update?: ExamClassUpdateWithWhereUniqueWithoutExamInput | ExamClassUpdateWithWhereUniqueWithoutExamInput[]
    updateMany?: ExamClassUpdateManyWithWhereWithoutExamInput | ExamClassUpdateManyWithWhereWithoutExamInput[]
    deleteMany?: ExamClassScalarWhereInput | ExamClassScalarWhereInput[]
  }

  export type ExamCreateNestedOneWithoutBench_overridesInput = {
    create?: XOR<ExamCreateWithoutBench_overridesInput, ExamUncheckedCreateWithoutBench_overridesInput>
    connectOrCreate?: ExamCreateOrConnectWithoutBench_overridesInput
    connect?: ExamWhereUniqueInput
  }

  export type BenchCreateNestedOneWithoutBench_overridesInput = {
    create?: XOR<BenchCreateWithoutBench_overridesInput, BenchUncheckedCreateWithoutBench_overridesInput>
    connectOrCreate?: BenchCreateOrConnectWithoutBench_overridesInput
    connect?: BenchWhereUniqueInput
  }

  export type ExamUpdateOneRequiredWithoutBench_overridesNestedInput = {
    create?: XOR<ExamCreateWithoutBench_overridesInput, ExamUncheckedCreateWithoutBench_overridesInput>
    connectOrCreate?: ExamCreateOrConnectWithoutBench_overridesInput
    upsert?: ExamUpsertWithoutBench_overridesInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutBench_overridesInput, ExamUpdateWithoutBench_overridesInput>, ExamUncheckedUpdateWithoutBench_overridesInput>
  }

  export type BenchUpdateOneRequiredWithoutBench_overridesNestedInput = {
    create?: XOR<BenchCreateWithoutBench_overridesInput, BenchUncheckedCreateWithoutBench_overridesInput>
    connectOrCreate?: BenchCreateOrConnectWithoutBench_overridesInput
    upsert?: BenchUpsertWithoutBench_overridesInput
    connect?: BenchWhereUniqueInput
    update?: XOR<XOR<BenchUpdateToOneWithWhereWithoutBench_overridesInput, BenchUpdateWithoutBench_overridesInput>, BenchUncheckedUpdateWithoutBench_overridesInput>
  }

  export type ExamCreateNestedOneWithoutExam_classesInput = {
    create?: XOR<ExamCreateWithoutExam_classesInput, ExamUncheckedCreateWithoutExam_classesInput>
    connectOrCreate?: ExamCreateOrConnectWithoutExam_classesInput
    connect?: ExamWhereUniqueInput
  }

  export type SchoolClassCreateNestedOneWithoutExam_classesInput = {
    create?: XOR<SchoolClassCreateWithoutExam_classesInput, SchoolClassUncheckedCreateWithoutExam_classesInput>
    connectOrCreate?: SchoolClassCreateOrConnectWithoutExam_classesInput
    connect?: SchoolClassWhereUniqueInput
  }

  export type ExamUpdateOneRequiredWithoutExam_classesNestedInput = {
    create?: XOR<ExamCreateWithoutExam_classesInput, ExamUncheckedCreateWithoutExam_classesInput>
    connectOrCreate?: ExamCreateOrConnectWithoutExam_classesInput
    upsert?: ExamUpsertWithoutExam_classesInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutExam_classesInput, ExamUpdateWithoutExam_classesInput>, ExamUncheckedUpdateWithoutExam_classesInput>
  }

  export type SchoolClassUpdateOneRequiredWithoutExam_classesNestedInput = {
    create?: XOR<SchoolClassCreateWithoutExam_classesInput, SchoolClassUncheckedCreateWithoutExam_classesInput>
    connectOrCreate?: SchoolClassCreateOrConnectWithoutExam_classesInput
    upsert?: SchoolClassUpsertWithoutExam_classesInput
    connect?: SchoolClassWhereUniqueInput
    update?: XOR<XOR<SchoolClassUpdateToOneWithWhereWithoutExam_classesInput, SchoolClassUpdateWithoutExam_classesInput>, SchoolClassUncheckedUpdateWithoutExam_classesInput>
  }

  export type ExamCreateNestedOneWithoutRegistrationsInput = {
    create?: XOR<ExamCreateWithoutRegistrationsInput, ExamUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutRegistrationsInput
    connect?: ExamWhereUniqueInput
  }

  export type StudentCreateNestedOneWithoutRegistrationsInput = {
    create?: XOR<StudentCreateWithoutRegistrationsInput, StudentUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutRegistrationsInput
    connect?: StudentWhereUniqueInput
  }

  export type ExamUpdateOneRequiredWithoutRegistrationsNestedInput = {
    create?: XOR<ExamCreateWithoutRegistrationsInput, ExamUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutRegistrationsInput
    upsert?: ExamUpsertWithoutRegistrationsInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutRegistrationsInput, ExamUpdateWithoutRegistrationsInput>, ExamUncheckedUpdateWithoutRegistrationsInput>
  }

  export type StudentUpdateOneRequiredWithoutRegistrationsNestedInput = {
    create?: XOR<StudentCreateWithoutRegistrationsInput, StudentUncheckedCreateWithoutRegistrationsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutRegistrationsInput
    upsert?: StudentUpsertWithoutRegistrationsInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutRegistrationsInput, StudentUpdateWithoutRegistrationsInput>, StudentUncheckedUpdateWithoutRegistrationsInput>
  }

  export type ExamCreateNestedOneWithoutAllocationsInput = {
    create?: XOR<ExamCreateWithoutAllocationsInput, ExamUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutAllocationsInput
    connect?: ExamWhereUniqueInput
  }

  export type StudentCreateNestedOneWithoutAllocationsInput = {
    create?: XOR<StudentCreateWithoutAllocationsInput, StudentUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAllocationsInput
    connect?: StudentWhereUniqueInput
  }

  export type BenchCreateNestedOneWithoutAllocationsInput = {
    create?: XOR<BenchCreateWithoutAllocationsInput, BenchUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: BenchCreateOrConnectWithoutAllocationsInput
    connect?: BenchWhereUniqueInput
  }

  export type ExamUpdateOneRequiredWithoutAllocationsNestedInput = {
    create?: XOR<ExamCreateWithoutAllocationsInput, ExamUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: ExamCreateOrConnectWithoutAllocationsInput
    upsert?: ExamUpsertWithoutAllocationsInput
    connect?: ExamWhereUniqueInput
    update?: XOR<XOR<ExamUpdateToOneWithWhereWithoutAllocationsInput, ExamUpdateWithoutAllocationsInput>, ExamUncheckedUpdateWithoutAllocationsInput>
  }

  export type StudentUpdateOneRequiredWithoutAllocationsNestedInput = {
    create?: XOR<StudentCreateWithoutAllocationsInput, StudentUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAllocationsInput
    upsert?: StudentUpsertWithoutAllocationsInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutAllocationsInput, StudentUpdateWithoutAllocationsInput>, StudentUncheckedUpdateWithoutAllocationsInput>
  }

  export type BenchUpdateOneRequiredWithoutAllocationsNestedInput = {
    create?: XOR<BenchCreateWithoutAllocationsInput, BenchUncheckedCreateWithoutAllocationsInput>
    connectOrCreate?: BenchCreateOrConnectWithoutAllocationsInput
    upsert?: BenchUpsertWithoutAllocationsInput
    connect?: BenchWhereUniqueInput
    update?: XOR<XOR<BenchUpdateToOneWithWhereWithoutAllocationsInput, BenchUpdateWithoutAllocationsInput>, BenchUncheckedUpdateWithoutAllocationsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type StudentCreateWithoutSchool_classInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    registrations?: ExamRegistrationCreateNestedManyWithoutStudentInput
    allocations?: AllocationCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutSchool_classInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutStudentInput
    allocations?: AllocationUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutSchool_classInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutSchool_classInput, StudentUncheckedCreateWithoutSchool_classInput>
  }

  export type StudentCreateManySchool_classInputEnvelope = {
    data: StudentCreateManySchool_classInput | StudentCreateManySchool_classInput[]
    skipDuplicates?: boolean
  }

  export type ExamClassCreateWithoutSchool_classInput = {
    id?: bigint | number
    exam: ExamCreateNestedOneWithoutExam_classesInput
  }

  export type ExamClassUncheckedCreateWithoutSchool_classInput = {
    id?: bigint | number
    exam_id: bigint | number
  }

  export type ExamClassCreateOrConnectWithoutSchool_classInput = {
    where: ExamClassWhereUniqueInput
    create: XOR<ExamClassCreateWithoutSchool_classInput, ExamClassUncheckedCreateWithoutSchool_classInput>
  }

  export type ExamClassCreateManySchool_classInputEnvelope = {
    data: ExamClassCreateManySchool_classInput | ExamClassCreateManySchool_classInput[]
    skipDuplicates?: boolean
  }

  export type StudentUpsertWithWhereUniqueWithoutSchool_classInput = {
    where: StudentWhereUniqueInput
    update: XOR<StudentUpdateWithoutSchool_classInput, StudentUncheckedUpdateWithoutSchool_classInput>
    create: XOR<StudentCreateWithoutSchool_classInput, StudentUncheckedCreateWithoutSchool_classInput>
  }

  export type StudentUpdateWithWhereUniqueWithoutSchool_classInput = {
    where: StudentWhereUniqueInput
    data: XOR<StudentUpdateWithoutSchool_classInput, StudentUncheckedUpdateWithoutSchool_classInput>
  }

  export type StudentUpdateManyWithWhereWithoutSchool_classInput = {
    where: StudentScalarWhereInput
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyWithoutSchool_classInput>
  }

  export type StudentScalarWhereInput = {
    AND?: StudentScalarWhereInput | StudentScalarWhereInput[]
    OR?: StudentScalarWhereInput[]
    NOT?: StudentScalarWhereInput | StudentScalarWhereInput[]
    id?: BigIntFilter<"Student"> | bigint | number
    name?: StringNullableFilter<"Student"> | string | null
    roll_number?: StringFilter<"Student"> | string
    identification_mode?: StringFilter<"Student"> | string
    school_class_id?: BigIntFilter<"Student"> | bigint | number
  }

  export type ExamClassUpsertWithWhereUniqueWithoutSchool_classInput = {
    where: ExamClassWhereUniqueInput
    update: XOR<ExamClassUpdateWithoutSchool_classInput, ExamClassUncheckedUpdateWithoutSchool_classInput>
    create: XOR<ExamClassCreateWithoutSchool_classInput, ExamClassUncheckedCreateWithoutSchool_classInput>
  }

  export type ExamClassUpdateWithWhereUniqueWithoutSchool_classInput = {
    where: ExamClassWhereUniqueInput
    data: XOR<ExamClassUpdateWithoutSchool_classInput, ExamClassUncheckedUpdateWithoutSchool_classInput>
  }

  export type ExamClassUpdateManyWithWhereWithoutSchool_classInput = {
    where: ExamClassScalarWhereInput
    data: XOR<ExamClassUpdateManyMutationInput, ExamClassUncheckedUpdateManyWithoutSchool_classInput>
  }

  export type ExamClassScalarWhereInput = {
    AND?: ExamClassScalarWhereInput | ExamClassScalarWhereInput[]
    OR?: ExamClassScalarWhereInput[]
    NOT?: ExamClassScalarWhereInput | ExamClassScalarWhereInput[]
    id?: BigIntFilter<"ExamClass"> | bigint | number
    exam_id?: BigIntFilter<"ExamClass"> | bigint | number
    school_class_id?: BigIntFilter<"ExamClass"> | bigint | number
  }

  export type SchoolClassCreateWithoutStudentsInput = {
    id?: bigint | number
    class_name: string
    section: string
    exam_classes?: ExamClassCreateNestedManyWithoutSchool_classInput
  }

  export type SchoolClassUncheckedCreateWithoutStudentsInput = {
    id?: bigint | number
    class_name: string
    section: string
    exam_classes?: ExamClassUncheckedCreateNestedManyWithoutSchool_classInput
  }

  export type SchoolClassCreateOrConnectWithoutStudentsInput = {
    where: SchoolClassWhereUniqueInput
    create: XOR<SchoolClassCreateWithoutStudentsInput, SchoolClassUncheckedCreateWithoutStudentsInput>
  }

  export type ExamRegistrationCreateWithoutStudentInput = {
    id?: bigint | number
    exam: ExamCreateNestedOneWithoutRegistrationsInput
  }

  export type ExamRegistrationUncheckedCreateWithoutStudentInput = {
    id?: bigint | number
    exam_id: bigint | number
  }

  export type ExamRegistrationCreateOrConnectWithoutStudentInput = {
    where: ExamRegistrationWhereUniqueInput
    create: XOR<ExamRegistrationCreateWithoutStudentInput, ExamRegistrationUncheckedCreateWithoutStudentInput>
  }

  export type ExamRegistrationCreateManyStudentInputEnvelope = {
    data: ExamRegistrationCreateManyStudentInput | ExamRegistrationCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type AllocationCreateWithoutStudentInput = {
    id?: bigint | number
    seat_number: number
    exam: ExamCreateNestedOneWithoutAllocationsInput
    bench: BenchCreateNestedOneWithoutAllocationsInput
  }

  export type AllocationUncheckedCreateWithoutStudentInput = {
    id?: bigint | number
    seat_number: number
    exam_id: bigint | number
    bench_id: bigint | number
  }

  export type AllocationCreateOrConnectWithoutStudentInput = {
    where: AllocationWhereUniqueInput
    create: XOR<AllocationCreateWithoutStudentInput, AllocationUncheckedCreateWithoutStudentInput>
  }

  export type AllocationCreateManyStudentInputEnvelope = {
    data: AllocationCreateManyStudentInput | AllocationCreateManyStudentInput[]
    skipDuplicates?: boolean
  }

  export type SchoolClassUpsertWithoutStudentsInput = {
    update: XOR<SchoolClassUpdateWithoutStudentsInput, SchoolClassUncheckedUpdateWithoutStudentsInput>
    create: XOR<SchoolClassCreateWithoutStudentsInput, SchoolClassUncheckedCreateWithoutStudentsInput>
    where?: SchoolClassWhereInput
  }

  export type SchoolClassUpdateToOneWithWhereWithoutStudentsInput = {
    where?: SchoolClassWhereInput
    data: XOR<SchoolClassUpdateWithoutStudentsInput, SchoolClassUncheckedUpdateWithoutStudentsInput>
  }

  export type SchoolClassUpdateWithoutStudentsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
    exam_classes?: ExamClassUpdateManyWithoutSchool_classNestedInput
  }

  export type SchoolClassUncheckedUpdateWithoutStudentsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
    exam_classes?: ExamClassUncheckedUpdateManyWithoutSchool_classNestedInput
  }

  export type ExamRegistrationUpsertWithWhereUniqueWithoutStudentInput = {
    where: ExamRegistrationWhereUniqueInput
    update: XOR<ExamRegistrationUpdateWithoutStudentInput, ExamRegistrationUncheckedUpdateWithoutStudentInput>
    create: XOR<ExamRegistrationCreateWithoutStudentInput, ExamRegistrationUncheckedCreateWithoutStudentInput>
  }

  export type ExamRegistrationUpdateWithWhereUniqueWithoutStudentInput = {
    where: ExamRegistrationWhereUniqueInput
    data: XOR<ExamRegistrationUpdateWithoutStudentInput, ExamRegistrationUncheckedUpdateWithoutStudentInput>
  }

  export type ExamRegistrationUpdateManyWithWhereWithoutStudentInput = {
    where: ExamRegistrationScalarWhereInput
    data: XOR<ExamRegistrationUpdateManyMutationInput, ExamRegistrationUncheckedUpdateManyWithoutStudentInput>
  }

  export type ExamRegistrationScalarWhereInput = {
    AND?: ExamRegistrationScalarWhereInput | ExamRegistrationScalarWhereInput[]
    OR?: ExamRegistrationScalarWhereInput[]
    NOT?: ExamRegistrationScalarWhereInput | ExamRegistrationScalarWhereInput[]
    id?: BigIntFilter<"ExamRegistration"> | bigint | number
    exam_id?: BigIntFilter<"ExamRegistration"> | bigint | number
    student_id?: BigIntFilter<"ExamRegistration"> | bigint | number
  }

  export type AllocationUpsertWithWhereUniqueWithoutStudentInput = {
    where: AllocationWhereUniqueInput
    update: XOR<AllocationUpdateWithoutStudentInput, AllocationUncheckedUpdateWithoutStudentInput>
    create: XOR<AllocationCreateWithoutStudentInput, AllocationUncheckedCreateWithoutStudentInput>
  }

  export type AllocationUpdateWithWhereUniqueWithoutStudentInput = {
    where: AllocationWhereUniqueInput
    data: XOR<AllocationUpdateWithoutStudentInput, AllocationUncheckedUpdateWithoutStudentInput>
  }

  export type AllocationUpdateManyWithWhereWithoutStudentInput = {
    where: AllocationScalarWhereInput
    data: XOR<AllocationUpdateManyMutationInput, AllocationUncheckedUpdateManyWithoutStudentInput>
  }

  export type AllocationScalarWhereInput = {
    AND?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
    OR?: AllocationScalarWhereInput[]
    NOT?: AllocationScalarWhereInput | AllocationScalarWhereInput[]
    id?: BigIntFilter<"Allocation"> | bigint | number
    seat_number?: IntFilter<"Allocation"> | number
    exam_id?: BigIntFilter<"Allocation"> | bigint | number
    student_id?: BigIntFilter<"Allocation"> | bigint | number
    bench_id?: BigIntFilter<"Allocation"> | bigint | number
  }

  export type BenchCreateWithoutRoomInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    allocations?: AllocationCreateNestedManyWithoutBenchInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutBenchInput
  }

  export type BenchUncheckedCreateWithoutRoomInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    allocations?: AllocationUncheckedCreateNestedManyWithoutBenchInput
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutBenchInput
  }

  export type BenchCreateOrConnectWithoutRoomInput = {
    where: BenchWhereUniqueInput
    create: XOR<BenchCreateWithoutRoomInput, BenchUncheckedCreateWithoutRoomInput>
  }

  export type BenchCreateManyRoomInputEnvelope = {
    data: BenchCreateManyRoomInput | BenchCreateManyRoomInput[]
    skipDuplicates?: boolean
  }

  export type BenchUpsertWithWhereUniqueWithoutRoomInput = {
    where: BenchWhereUniqueInput
    update: XOR<BenchUpdateWithoutRoomInput, BenchUncheckedUpdateWithoutRoomInput>
    create: XOR<BenchCreateWithoutRoomInput, BenchUncheckedCreateWithoutRoomInput>
  }

  export type BenchUpdateWithWhereUniqueWithoutRoomInput = {
    where: BenchWhereUniqueInput
    data: XOR<BenchUpdateWithoutRoomInput, BenchUncheckedUpdateWithoutRoomInput>
  }

  export type BenchUpdateManyWithWhereWithoutRoomInput = {
    where: BenchScalarWhereInput
    data: XOR<BenchUpdateManyMutationInput, BenchUncheckedUpdateManyWithoutRoomInput>
  }

  export type BenchScalarWhereInput = {
    AND?: BenchScalarWhereInput | BenchScalarWhereInput[]
    OR?: BenchScalarWhereInput[]
    NOT?: BenchScalarWhereInput | BenchScalarWhereInput[]
    id?: BigIntFilter<"Bench"> | bigint | number
    bench_number?: IntFilter<"Bench"> | number
    capacity?: IntFilter<"Bench"> | number
    room_id?: BigIntFilter<"Bench"> | bigint | number
  }

  export type RoomCreateWithoutBenchesInput = {
    id?: bigint | number
    room_name: string
  }

  export type RoomUncheckedCreateWithoutBenchesInput = {
    id?: bigint | number
    room_name: string
  }

  export type RoomCreateOrConnectWithoutBenchesInput = {
    where: RoomWhereUniqueInput
    create: XOR<RoomCreateWithoutBenchesInput, RoomUncheckedCreateWithoutBenchesInput>
  }

  export type AllocationCreateWithoutBenchInput = {
    id?: bigint | number
    seat_number: number
    exam: ExamCreateNestedOneWithoutAllocationsInput
    student: StudentCreateNestedOneWithoutAllocationsInput
  }

  export type AllocationUncheckedCreateWithoutBenchInput = {
    id?: bigint | number
    seat_number: number
    exam_id: bigint | number
    student_id: bigint | number
  }

  export type AllocationCreateOrConnectWithoutBenchInput = {
    where: AllocationWhereUniqueInput
    create: XOR<AllocationCreateWithoutBenchInput, AllocationUncheckedCreateWithoutBenchInput>
  }

  export type AllocationCreateManyBenchInputEnvelope = {
    data: AllocationCreateManyBenchInput | AllocationCreateManyBenchInput[]
    skipDuplicates?: boolean
  }

  export type ExamBenchOverrideCreateWithoutBenchInput = {
    id?: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
    exam: ExamCreateNestedOneWithoutBench_overridesInput
  }

  export type ExamBenchOverrideUncheckedCreateWithoutBenchInput = {
    id?: bigint | number
    exam_id: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExamBenchOverrideCreateOrConnectWithoutBenchInput = {
    where: ExamBenchOverrideWhereUniqueInput
    create: XOR<ExamBenchOverrideCreateWithoutBenchInput, ExamBenchOverrideUncheckedCreateWithoutBenchInput>
  }

  export type ExamBenchOverrideCreateManyBenchInputEnvelope = {
    data: ExamBenchOverrideCreateManyBenchInput | ExamBenchOverrideCreateManyBenchInput[]
    skipDuplicates?: boolean
  }

  export type RoomUpsertWithoutBenchesInput = {
    update: XOR<RoomUpdateWithoutBenchesInput, RoomUncheckedUpdateWithoutBenchesInput>
    create: XOR<RoomCreateWithoutBenchesInput, RoomUncheckedCreateWithoutBenchesInput>
    where?: RoomWhereInput
  }

  export type RoomUpdateToOneWithWhereWithoutBenchesInput = {
    where?: RoomWhereInput
    data: XOR<RoomUpdateWithoutBenchesInput, RoomUncheckedUpdateWithoutBenchesInput>
  }

  export type RoomUpdateWithoutBenchesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    room_name?: StringFieldUpdateOperationsInput | string
  }

  export type RoomUncheckedUpdateWithoutBenchesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    room_name?: StringFieldUpdateOperationsInput | string
  }

  export type AllocationUpsertWithWhereUniqueWithoutBenchInput = {
    where: AllocationWhereUniqueInput
    update: XOR<AllocationUpdateWithoutBenchInput, AllocationUncheckedUpdateWithoutBenchInput>
    create: XOR<AllocationCreateWithoutBenchInput, AllocationUncheckedCreateWithoutBenchInput>
  }

  export type AllocationUpdateWithWhereUniqueWithoutBenchInput = {
    where: AllocationWhereUniqueInput
    data: XOR<AllocationUpdateWithoutBenchInput, AllocationUncheckedUpdateWithoutBenchInput>
  }

  export type AllocationUpdateManyWithWhereWithoutBenchInput = {
    where: AllocationScalarWhereInput
    data: XOR<AllocationUpdateManyMutationInput, AllocationUncheckedUpdateManyWithoutBenchInput>
  }

  export type ExamBenchOverrideUpsertWithWhereUniqueWithoutBenchInput = {
    where: ExamBenchOverrideWhereUniqueInput
    update: XOR<ExamBenchOverrideUpdateWithoutBenchInput, ExamBenchOverrideUncheckedUpdateWithoutBenchInput>
    create: XOR<ExamBenchOverrideCreateWithoutBenchInput, ExamBenchOverrideUncheckedCreateWithoutBenchInput>
  }

  export type ExamBenchOverrideUpdateWithWhereUniqueWithoutBenchInput = {
    where: ExamBenchOverrideWhereUniqueInput
    data: XOR<ExamBenchOverrideUpdateWithoutBenchInput, ExamBenchOverrideUncheckedUpdateWithoutBenchInput>
  }

  export type ExamBenchOverrideUpdateManyWithWhereWithoutBenchInput = {
    where: ExamBenchOverrideScalarWhereInput
    data: XOR<ExamBenchOverrideUpdateManyMutationInput, ExamBenchOverrideUncheckedUpdateManyWithoutBenchInput>
  }

  export type ExamBenchOverrideScalarWhereInput = {
    AND?: ExamBenchOverrideScalarWhereInput | ExamBenchOverrideScalarWhereInput[]
    OR?: ExamBenchOverrideScalarWhereInput[]
    NOT?: ExamBenchOverrideScalarWhereInput | ExamBenchOverrideScalarWhereInput[]
    id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    exam_id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    bench_id?: BigIntFilter<"ExamBenchOverride"> | bigint | number
    override_capacity?: IntFilter<"ExamBenchOverride"> | number
    created_at?: DateTimeFilter<"ExamBenchOverride"> | Date | string
    updated_at?: DateTimeFilter<"ExamBenchOverride"> | Date | string
  }

  export type ExamRegistrationCreateWithoutExamInput = {
    id?: bigint | number
    student: StudentCreateNestedOneWithoutRegistrationsInput
  }

  export type ExamRegistrationUncheckedCreateWithoutExamInput = {
    id?: bigint | number
    student_id: bigint | number
  }

  export type ExamRegistrationCreateOrConnectWithoutExamInput = {
    where: ExamRegistrationWhereUniqueInput
    create: XOR<ExamRegistrationCreateWithoutExamInput, ExamRegistrationUncheckedCreateWithoutExamInput>
  }

  export type ExamRegistrationCreateManyExamInputEnvelope = {
    data: ExamRegistrationCreateManyExamInput | ExamRegistrationCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type AllocationCreateWithoutExamInput = {
    id?: bigint | number
    seat_number: number
    student: StudentCreateNestedOneWithoutAllocationsInput
    bench: BenchCreateNestedOneWithoutAllocationsInput
  }

  export type AllocationUncheckedCreateWithoutExamInput = {
    id?: bigint | number
    seat_number: number
    student_id: bigint | number
    bench_id: bigint | number
  }

  export type AllocationCreateOrConnectWithoutExamInput = {
    where: AllocationWhereUniqueInput
    create: XOR<AllocationCreateWithoutExamInput, AllocationUncheckedCreateWithoutExamInput>
  }

  export type AllocationCreateManyExamInputEnvelope = {
    data: AllocationCreateManyExamInput | AllocationCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type ExamBenchOverrideCreateWithoutExamInput = {
    id?: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
    bench: BenchCreateNestedOneWithoutBench_overridesInput
  }

  export type ExamBenchOverrideUncheckedCreateWithoutExamInput = {
    id?: bigint | number
    bench_id: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExamBenchOverrideCreateOrConnectWithoutExamInput = {
    where: ExamBenchOverrideWhereUniqueInput
    create: XOR<ExamBenchOverrideCreateWithoutExamInput, ExamBenchOverrideUncheckedCreateWithoutExamInput>
  }

  export type ExamBenchOverrideCreateManyExamInputEnvelope = {
    data: ExamBenchOverrideCreateManyExamInput | ExamBenchOverrideCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type ExamClassCreateWithoutExamInput = {
    id?: bigint | number
    school_class: SchoolClassCreateNestedOneWithoutExam_classesInput
  }

  export type ExamClassUncheckedCreateWithoutExamInput = {
    id?: bigint | number
    school_class_id: bigint | number
  }

  export type ExamClassCreateOrConnectWithoutExamInput = {
    where: ExamClassWhereUniqueInput
    create: XOR<ExamClassCreateWithoutExamInput, ExamClassUncheckedCreateWithoutExamInput>
  }

  export type ExamClassCreateManyExamInputEnvelope = {
    data: ExamClassCreateManyExamInput | ExamClassCreateManyExamInput[]
    skipDuplicates?: boolean
  }

  export type ExamRegistrationUpsertWithWhereUniqueWithoutExamInput = {
    where: ExamRegistrationWhereUniqueInput
    update: XOR<ExamRegistrationUpdateWithoutExamInput, ExamRegistrationUncheckedUpdateWithoutExamInput>
    create: XOR<ExamRegistrationCreateWithoutExamInput, ExamRegistrationUncheckedCreateWithoutExamInput>
  }

  export type ExamRegistrationUpdateWithWhereUniqueWithoutExamInput = {
    where: ExamRegistrationWhereUniqueInput
    data: XOR<ExamRegistrationUpdateWithoutExamInput, ExamRegistrationUncheckedUpdateWithoutExamInput>
  }

  export type ExamRegistrationUpdateManyWithWhereWithoutExamInput = {
    where: ExamRegistrationScalarWhereInput
    data: XOR<ExamRegistrationUpdateManyMutationInput, ExamRegistrationUncheckedUpdateManyWithoutExamInput>
  }

  export type AllocationUpsertWithWhereUniqueWithoutExamInput = {
    where: AllocationWhereUniqueInput
    update: XOR<AllocationUpdateWithoutExamInput, AllocationUncheckedUpdateWithoutExamInput>
    create: XOR<AllocationCreateWithoutExamInput, AllocationUncheckedCreateWithoutExamInput>
  }

  export type AllocationUpdateWithWhereUniqueWithoutExamInput = {
    where: AllocationWhereUniqueInput
    data: XOR<AllocationUpdateWithoutExamInput, AllocationUncheckedUpdateWithoutExamInput>
  }

  export type AllocationUpdateManyWithWhereWithoutExamInput = {
    where: AllocationScalarWhereInput
    data: XOR<AllocationUpdateManyMutationInput, AllocationUncheckedUpdateManyWithoutExamInput>
  }

  export type ExamBenchOverrideUpsertWithWhereUniqueWithoutExamInput = {
    where: ExamBenchOverrideWhereUniqueInput
    update: XOR<ExamBenchOverrideUpdateWithoutExamInput, ExamBenchOverrideUncheckedUpdateWithoutExamInput>
    create: XOR<ExamBenchOverrideCreateWithoutExamInput, ExamBenchOverrideUncheckedCreateWithoutExamInput>
  }

  export type ExamBenchOverrideUpdateWithWhereUniqueWithoutExamInput = {
    where: ExamBenchOverrideWhereUniqueInput
    data: XOR<ExamBenchOverrideUpdateWithoutExamInput, ExamBenchOverrideUncheckedUpdateWithoutExamInput>
  }

  export type ExamBenchOverrideUpdateManyWithWhereWithoutExamInput = {
    where: ExamBenchOverrideScalarWhereInput
    data: XOR<ExamBenchOverrideUpdateManyMutationInput, ExamBenchOverrideUncheckedUpdateManyWithoutExamInput>
  }

  export type ExamClassUpsertWithWhereUniqueWithoutExamInput = {
    where: ExamClassWhereUniqueInput
    update: XOR<ExamClassUpdateWithoutExamInput, ExamClassUncheckedUpdateWithoutExamInput>
    create: XOR<ExamClassCreateWithoutExamInput, ExamClassUncheckedCreateWithoutExamInput>
  }

  export type ExamClassUpdateWithWhereUniqueWithoutExamInput = {
    where: ExamClassWhereUniqueInput
    data: XOR<ExamClassUpdateWithoutExamInput, ExamClassUncheckedUpdateWithoutExamInput>
  }

  export type ExamClassUpdateManyWithWhereWithoutExamInput = {
    where: ExamClassScalarWhereInput
    data: XOR<ExamClassUpdateManyMutationInput, ExamClassUncheckedUpdateManyWithoutExamInput>
  }

  export type ExamCreateWithoutBench_overridesInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationCreateNestedManyWithoutExamInput
    allocations?: AllocationCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutBench_overridesInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutExamInput
    allocations?: AllocationUncheckedCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutBench_overridesInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutBench_overridesInput, ExamUncheckedCreateWithoutBench_overridesInput>
  }

  export type BenchCreateWithoutBench_overridesInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room: RoomCreateNestedOneWithoutBenchesInput
    allocations?: AllocationCreateNestedManyWithoutBenchInput
  }

  export type BenchUncheckedCreateWithoutBench_overridesInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room_id: bigint | number
    allocations?: AllocationUncheckedCreateNestedManyWithoutBenchInput
  }

  export type BenchCreateOrConnectWithoutBench_overridesInput = {
    where: BenchWhereUniqueInput
    create: XOR<BenchCreateWithoutBench_overridesInput, BenchUncheckedCreateWithoutBench_overridesInput>
  }

  export type ExamUpsertWithoutBench_overridesInput = {
    update: XOR<ExamUpdateWithoutBench_overridesInput, ExamUncheckedUpdateWithoutBench_overridesInput>
    create: XOR<ExamCreateWithoutBench_overridesInput, ExamUncheckedCreateWithoutBench_overridesInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutBench_overridesInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutBench_overridesInput, ExamUncheckedUpdateWithoutBench_overridesInput>
  }

  export type ExamUpdateWithoutBench_overridesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUpdateManyWithoutExamNestedInput
    allocations?: AllocationUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutBench_overridesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutExamNestedInput
    allocations?: AllocationUncheckedUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUncheckedUpdateManyWithoutExamNestedInput
  }

  export type BenchUpsertWithoutBench_overridesInput = {
    update: XOR<BenchUpdateWithoutBench_overridesInput, BenchUncheckedUpdateWithoutBench_overridesInput>
    create: XOR<BenchCreateWithoutBench_overridesInput, BenchUncheckedCreateWithoutBench_overridesInput>
    where?: BenchWhereInput
  }

  export type BenchUpdateToOneWithWhereWithoutBench_overridesInput = {
    where?: BenchWhereInput
    data: XOR<BenchUpdateWithoutBench_overridesInput, BenchUncheckedUpdateWithoutBench_overridesInput>
  }

  export type BenchUpdateWithoutBench_overridesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room?: RoomUpdateOneRequiredWithoutBenchesNestedInput
    allocations?: AllocationUpdateManyWithoutBenchNestedInput
  }

  export type BenchUncheckedUpdateWithoutBench_overridesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room_id?: BigIntFieldUpdateOperationsInput | bigint | number
    allocations?: AllocationUncheckedUpdateManyWithoutBenchNestedInput
  }

  export type ExamCreateWithoutExam_classesInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationCreateNestedManyWithoutExamInput
    allocations?: AllocationCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutExam_classesInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutExamInput
    allocations?: AllocationUncheckedCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutExam_classesInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutExam_classesInput, ExamUncheckedCreateWithoutExam_classesInput>
  }

  export type SchoolClassCreateWithoutExam_classesInput = {
    id?: bigint | number
    class_name: string
    section: string
    students?: StudentCreateNestedManyWithoutSchool_classInput
  }

  export type SchoolClassUncheckedCreateWithoutExam_classesInput = {
    id?: bigint | number
    class_name: string
    section: string
    students?: StudentUncheckedCreateNestedManyWithoutSchool_classInput
  }

  export type SchoolClassCreateOrConnectWithoutExam_classesInput = {
    where: SchoolClassWhereUniqueInput
    create: XOR<SchoolClassCreateWithoutExam_classesInput, SchoolClassUncheckedCreateWithoutExam_classesInput>
  }

  export type ExamUpsertWithoutExam_classesInput = {
    update: XOR<ExamUpdateWithoutExam_classesInput, ExamUncheckedUpdateWithoutExam_classesInput>
    create: XOR<ExamCreateWithoutExam_classesInput, ExamUncheckedCreateWithoutExam_classesInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutExam_classesInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutExam_classesInput, ExamUncheckedUpdateWithoutExam_classesInput>
  }

  export type ExamUpdateWithoutExam_classesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUpdateManyWithoutExamNestedInput
    allocations?: AllocationUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutExam_classesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutExamNestedInput
    allocations?: AllocationUncheckedUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutExamNestedInput
  }

  export type SchoolClassUpsertWithoutExam_classesInput = {
    update: XOR<SchoolClassUpdateWithoutExam_classesInput, SchoolClassUncheckedUpdateWithoutExam_classesInput>
    create: XOR<SchoolClassCreateWithoutExam_classesInput, SchoolClassUncheckedCreateWithoutExam_classesInput>
    where?: SchoolClassWhereInput
  }

  export type SchoolClassUpdateToOneWithWhereWithoutExam_classesInput = {
    where?: SchoolClassWhereInput
    data: XOR<SchoolClassUpdateWithoutExam_classesInput, SchoolClassUncheckedUpdateWithoutExam_classesInput>
  }

  export type SchoolClassUpdateWithoutExam_classesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
    students?: StudentUpdateManyWithoutSchool_classNestedInput
  }

  export type SchoolClassUncheckedUpdateWithoutExam_classesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    class_name?: StringFieldUpdateOperationsInput | string
    section?: StringFieldUpdateOperationsInput | string
    students?: StudentUncheckedUpdateManyWithoutSchool_classNestedInput
  }

  export type ExamCreateWithoutRegistrationsInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    allocations?: AllocationCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutRegistrationsInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    allocations?: AllocationUncheckedCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutRegistrationsInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutRegistrationsInput, ExamUncheckedCreateWithoutRegistrationsInput>
  }

  export type StudentCreateWithoutRegistrationsInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class: SchoolClassCreateNestedOneWithoutStudentsInput
    allocations?: AllocationCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutRegistrationsInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class_id: bigint | number
    allocations?: AllocationUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutRegistrationsInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutRegistrationsInput, StudentUncheckedCreateWithoutRegistrationsInput>
  }

  export type ExamUpsertWithoutRegistrationsInput = {
    update: XOR<ExamUpdateWithoutRegistrationsInput, ExamUncheckedUpdateWithoutRegistrationsInput>
    create: XOR<ExamCreateWithoutRegistrationsInput, ExamUncheckedCreateWithoutRegistrationsInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutRegistrationsInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutRegistrationsInput, ExamUncheckedUpdateWithoutRegistrationsInput>
  }

  export type ExamUpdateWithoutRegistrationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    allocations?: AllocationUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutRegistrationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    allocations?: AllocationUncheckedUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUncheckedUpdateManyWithoutExamNestedInput
  }

  export type StudentUpsertWithoutRegistrationsInput = {
    update: XOR<StudentUpdateWithoutRegistrationsInput, StudentUncheckedUpdateWithoutRegistrationsInput>
    create: XOR<StudentCreateWithoutRegistrationsInput, StudentUncheckedCreateWithoutRegistrationsInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutRegistrationsInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutRegistrationsInput, StudentUncheckedUpdateWithoutRegistrationsInput>
  }

  export type StudentUpdateWithoutRegistrationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class?: SchoolClassUpdateOneRequiredWithoutStudentsNestedInput
    allocations?: AllocationUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutRegistrationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
    allocations?: AllocationUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type ExamCreateWithoutAllocationsInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassCreateNestedManyWithoutExamInput
  }

  export type ExamUncheckedCreateWithoutAllocationsInput = {
    id?: bigint | number
    subject: string
    exam_date: Date | string
    start_time: Date | string
    end_time: Date | string
    session?: string | null
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutExamInput
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutExamInput
    exam_classes?: ExamClassUncheckedCreateNestedManyWithoutExamInput
  }

  export type ExamCreateOrConnectWithoutAllocationsInput = {
    where: ExamWhereUniqueInput
    create: XOR<ExamCreateWithoutAllocationsInput, ExamUncheckedCreateWithoutAllocationsInput>
  }

  export type StudentCreateWithoutAllocationsInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class: SchoolClassCreateNestedOneWithoutStudentsInput
    registrations?: ExamRegistrationCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutAllocationsInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
    school_class_id: bigint | number
    registrations?: ExamRegistrationUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutAllocationsInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutAllocationsInput, StudentUncheckedCreateWithoutAllocationsInput>
  }

  export type BenchCreateWithoutAllocationsInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room: RoomCreateNestedOneWithoutBenchesInput
    bench_overrides?: ExamBenchOverrideCreateNestedManyWithoutBenchInput
  }

  export type BenchUncheckedCreateWithoutAllocationsInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
    room_id: bigint | number
    bench_overrides?: ExamBenchOverrideUncheckedCreateNestedManyWithoutBenchInput
  }

  export type BenchCreateOrConnectWithoutAllocationsInput = {
    where: BenchWhereUniqueInput
    create: XOR<BenchCreateWithoutAllocationsInput, BenchUncheckedCreateWithoutAllocationsInput>
  }

  export type ExamUpsertWithoutAllocationsInput = {
    update: XOR<ExamUpdateWithoutAllocationsInput, ExamUncheckedUpdateWithoutAllocationsInput>
    create: XOR<ExamCreateWithoutAllocationsInput, ExamUncheckedCreateWithoutAllocationsInput>
    where?: ExamWhereInput
  }

  export type ExamUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: ExamWhereInput
    data: XOR<ExamUpdateWithoutAllocationsInput, ExamUncheckedUpdateWithoutAllocationsInput>
  }

  export type ExamUpdateWithoutAllocationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUpdateManyWithoutExamNestedInput
  }

  export type ExamUncheckedUpdateWithoutAllocationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    subject?: StringFieldUpdateOperationsInput | string
    exam_date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: NullableStringFieldUpdateOperationsInput | string | null
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutExamNestedInput
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutExamNestedInput
    exam_classes?: ExamClassUncheckedUpdateManyWithoutExamNestedInput
  }

  export type StudentUpsertWithoutAllocationsInput = {
    update: XOR<StudentUpdateWithoutAllocationsInput, StudentUncheckedUpdateWithoutAllocationsInput>
    create: XOR<StudentCreateWithoutAllocationsInput, StudentUncheckedCreateWithoutAllocationsInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutAllocationsInput, StudentUncheckedUpdateWithoutAllocationsInput>
  }

  export type StudentUpdateWithoutAllocationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class?: SchoolClassUpdateOneRequiredWithoutStudentsNestedInput
    registrations?: ExamRegistrationUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutAllocationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type BenchUpsertWithoutAllocationsInput = {
    update: XOR<BenchUpdateWithoutAllocationsInput, BenchUncheckedUpdateWithoutAllocationsInput>
    create: XOR<BenchCreateWithoutAllocationsInput, BenchUncheckedCreateWithoutAllocationsInput>
    where?: BenchWhereInput
  }

  export type BenchUpdateToOneWithWhereWithoutAllocationsInput = {
    where?: BenchWhereInput
    data: XOR<BenchUpdateWithoutAllocationsInput, BenchUncheckedUpdateWithoutAllocationsInput>
  }

  export type BenchUpdateWithoutAllocationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room?: RoomUpdateOneRequiredWithoutBenchesNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutBenchNestedInput
  }

  export type BenchUncheckedUpdateWithoutAllocationsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    room_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutBenchNestedInput
  }

  export type StudentCreateManySchool_classInput = {
    id?: bigint | number
    name?: string | null
    roll_number: string
    identification_mode?: string
  }

  export type ExamClassCreateManySchool_classInput = {
    id?: bigint | number
    exam_id: bigint | number
  }

  export type StudentUpdateWithoutSchool_classInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    registrations?: ExamRegistrationUpdateManyWithoutStudentNestedInput
    allocations?: AllocationUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutSchool_classInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
    registrations?: ExamRegistrationUncheckedUpdateManyWithoutStudentNestedInput
    allocations?: AllocationUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateManyWithoutSchool_classInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    roll_number?: StringFieldUpdateOperationsInput | string
    identification_mode?: StringFieldUpdateOperationsInput | string
  }

  export type ExamClassUpdateWithoutSchool_classInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam?: ExamUpdateOneRequiredWithoutExam_classesNestedInput
  }

  export type ExamClassUncheckedUpdateWithoutSchool_classInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamClassUncheckedUpdateManyWithoutSchool_classInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamRegistrationCreateManyStudentInput = {
    id?: bigint | number
    exam_id: bigint | number
  }

  export type AllocationCreateManyStudentInput = {
    id?: bigint | number
    seat_number: number
    exam_id: bigint | number
    bench_id: bigint | number
  }

  export type ExamRegistrationUpdateWithoutStudentInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam?: ExamUpdateOneRequiredWithoutRegistrationsNestedInput
  }

  export type ExamRegistrationUncheckedUpdateWithoutStudentInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamRegistrationUncheckedUpdateManyWithoutStudentInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationUpdateWithoutStudentInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam?: ExamUpdateOneRequiredWithoutAllocationsNestedInput
    bench?: BenchUpdateOneRequiredWithoutAllocationsNestedInput
  }

  export type AllocationUncheckedUpdateWithoutStudentInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationUncheckedUpdateManyWithoutStudentInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type BenchCreateManyRoomInput = {
    id?: bigint | number
    bench_number: number
    capacity?: number
  }

  export type BenchUpdateWithoutRoomInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    allocations?: AllocationUpdateManyWithoutBenchNestedInput
    bench_overrides?: ExamBenchOverrideUpdateManyWithoutBenchNestedInput
  }

  export type BenchUncheckedUpdateWithoutRoomInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
    allocations?: AllocationUncheckedUpdateManyWithoutBenchNestedInput
    bench_overrides?: ExamBenchOverrideUncheckedUpdateManyWithoutBenchNestedInput
  }

  export type BenchUncheckedUpdateManyWithoutRoomInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_number?: IntFieldUpdateOperationsInput | number
    capacity?: IntFieldUpdateOperationsInput | number
  }

  export type AllocationCreateManyBenchInput = {
    id?: bigint | number
    seat_number: number
    exam_id: bigint | number
    student_id: bigint | number
  }

  export type ExamBenchOverrideCreateManyBenchInput = {
    id?: bigint | number
    exam_id: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type AllocationUpdateWithoutBenchInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam?: ExamUpdateOneRequiredWithoutAllocationsNestedInput
    student?: StudentUpdateOneRequiredWithoutAllocationsNestedInput
  }

  export type AllocationUncheckedUpdateWithoutBenchInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationUncheckedUpdateManyWithoutBenchInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamBenchOverrideUpdateWithoutBenchInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    exam?: ExamUpdateOneRequiredWithoutBench_overridesNestedInput
  }

  export type ExamBenchOverrideUncheckedUpdateWithoutBenchInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamBenchOverrideUncheckedUpdateManyWithoutBenchInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    exam_id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamRegistrationCreateManyExamInput = {
    id?: bigint | number
    student_id: bigint | number
  }

  export type AllocationCreateManyExamInput = {
    id?: bigint | number
    seat_number: number
    student_id: bigint | number
    bench_id: bigint | number
  }

  export type ExamBenchOverrideCreateManyExamInput = {
    id?: bigint | number
    bench_id: bigint | number
    override_capacity: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type ExamClassCreateManyExamInput = {
    id?: bigint | number
    school_class_id: bigint | number
  }

  export type ExamRegistrationUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    student?: StudentUpdateOneRequiredWithoutRegistrationsNestedInput
  }

  export type ExamRegistrationUncheckedUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamRegistrationUncheckedUpdateManyWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    student?: StudentUpdateOneRequiredWithoutAllocationsNestedInput
    bench?: BenchUpdateOneRequiredWithoutAllocationsNestedInput
  }

  export type AllocationUncheckedUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type AllocationUncheckedUpdateManyWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    seat_number?: IntFieldUpdateOperationsInput | number
    student_id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamBenchOverrideUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    bench?: BenchUpdateOneRequiredWithoutBench_overridesNestedInput
  }

  export type ExamBenchOverrideUncheckedUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamBenchOverrideUncheckedUpdateManyWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    bench_id?: BigIntFieldUpdateOperationsInput | bigint | number
    override_capacity?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExamClassUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    school_class?: SchoolClassUpdateOneRequiredWithoutExam_classesNestedInput
  }

  export type ExamClassUncheckedUpdateWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }

  export type ExamClassUncheckedUpdateManyWithoutExamInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    school_class_id?: BigIntFieldUpdateOperationsInput | bigint | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}