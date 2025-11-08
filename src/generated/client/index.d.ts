
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model adminaccount
 * 
 */
export type adminaccount = $Result.DefaultSelection<Prisma.$adminaccountPayload>
/**
 * Model studentaccount
 * 
 */
export type studentaccount = $Result.DefaultSelection<Prisma.$studentaccountPayload>
/**
 * Model studentpersonal
 * 
 */
export type studentpersonal = $Result.DefaultSelection<Prisma.$studentpersonalPayload>
/**
 * Model studentselectedcourse
 * 
 */
export type studentselectedcourse = $Result.DefaultSelection<Prisma.$studentselectedcoursePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Adminaccounts
 * const adminaccounts = await prisma.adminaccount.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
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
   * const prisma = new PrismaClient()
   * // Fetch zero or more Adminaccounts
   * const adminaccounts = await prisma.adminaccount.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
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
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.adminaccount`: Exposes CRUD operations for the **adminaccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Adminaccounts
    * const adminaccounts = await prisma.adminaccount.findMany()
    * ```
    */
  get adminaccount(): Prisma.adminaccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studentaccount`: Exposes CRUD operations for the **studentaccount** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Studentaccounts
    * const studentaccounts = await prisma.studentaccount.findMany()
    * ```
    */
  get studentaccount(): Prisma.studentaccountDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studentpersonal`: Exposes CRUD operations for the **studentpersonal** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Studentpersonals
    * const studentpersonals = await prisma.studentpersonal.findMany()
    * ```
    */
  get studentpersonal(): Prisma.studentpersonalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.studentselectedcourse`: Exposes CRUD operations for the **studentselectedcourse** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Studentselectedcourses
    * const studentselectedcourses = await prisma.studentselectedcourse.findMany()
    * ```
    */
  get studentselectedcourse(): Prisma.studentselectedcourseDelegate<ExtArgs, ClientOptions>;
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
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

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
   * Prisma Client JS version: 6.18.0
   * Query Engine version: 34b5a692b7bd79939a9a2c3ef97d816e749cda2f
   */
  export type PrismaVersion = {
    client: string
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
      (Without<T, U> & U) | (Without<U, T> & T)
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
    adminaccount: 'adminaccount',
    studentaccount: 'studentaccount',
    studentpersonal: 'studentpersonal',
    studentselectedcourse: 'studentselectedcourse'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "adminaccount" | "studentaccount" | "studentpersonal" | "studentselectedcourse"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      adminaccount: {
        payload: Prisma.$adminaccountPayload<ExtArgs>
        fields: Prisma.adminaccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.adminaccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.adminaccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>
          }
          findFirst: {
            args: Prisma.adminaccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.adminaccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>
          }
          findMany: {
            args: Prisma.adminaccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>[]
          }
          create: {
            args: Prisma.adminaccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>
          }
          createMany: {
            args: Prisma.adminaccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.adminaccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>
          }
          update: {
            args: Prisma.adminaccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>
          }
          deleteMany: {
            args: Prisma.adminaccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.adminaccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.adminaccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$adminaccountPayload>
          }
          aggregate: {
            args: Prisma.AdminaccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdminaccount>
          }
          groupBy: {
            args: Prisma.adminaccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdminaccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.adminaccountCountArgs<ExtArgs>
            result: $Utils.Optional<AdminaccountCountAggregateOutputType> | number
          }
        }
      }
      studentaccount: {
        payload: Prisma.$studentaccountPayload<ExtArgs>
        fields: Prisma.studentaccountFieldRefs
        operations: {
          findUnique: {
            args: Prisma.studentaccountFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.studentaccountFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>
          }
          findFirst: {
            args: Prisma.studentaccountFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.studentaccountFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>
          }
          findMany: {
            args: Prisma.studentaccountFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>[]
          }
          create: {
            args: Prisma.studentaccountCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>
          }
          createMany: {
            args: Prisma.studentaccountCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.studentaccountDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>
          }
          update: {
            args: Prisma.studentaccountUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>
          }
          deleteMany: {
            args: Prisma.studentaccountDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.studentaccountUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.studentaccountUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentaccountPayload>
          }
          aggregate: {
            args: Prisma.StudentaccountAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentaccount>
          }
          groupBy: {
            args: Prisma.studentaccountGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentaccountGroupByOutputType>[]
          }
          count: {
            args: Prisma.studentaccountCountArgs<ExtArgs>
            result: $Utils.Optional<StudentaccountCountAggregateOutputType> | number
          }
        }
      }
      studentpersonal: {
        payload: Prisma.$studentpersonalPayload<ExtArgs>
        fields: Prisma.studentpersonalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.studentpersonalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.studentpersonalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>
          }
          findFirst: {
            args: Prisma.studentpersonalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.studentpersonalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>
          }
          findMany: {
            args: Prisma.studentpersonalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>[]
          }
          create: {
            args: Prisma.studentpersonalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>
          }
          createMany: {
            args: Prisma.studentpersonalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.studentpersonalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>
          }
          update: {
            args: Prisma.studentpersonalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>
          }
          deleteMany: {
            args: Prisma.studentpersonalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.studentpersonalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.studentpersonalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentpersonalPayload>
          }
          aggregate: {
            args: Prisma.StudentpersonalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentpersonal>
          }
          groupBy: {
            args: Prisma.studentpersonalGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentpersonalGroupByOutputType>[]
          }
          count: {
            args: Prisma.studentpersonalCountArgs<ExtArgs>
            result: $Utils.Optional<StudentpersonalCountAggregateOutputType> | number
          }
        }
      }
      studentselectedcourse: {
        payload: Prisma.$studentselectedcoursePayload<ExtArgs>
        fields: Prisma.studentselectedcourseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.studentselectedcourseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.studentselectedcourseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>
          }
          findFirst: {
            args: Prisma.studentselectedcourseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.studentselectedcourseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>
          }
          findMany: {
            args: Prisma.studentselectedcourseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>[]
          }
          create: {
            args: Prisma.studentselectedcourseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>
          }
          createMany: {
            args: Prisma.studentselectedcourseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.studentselectedcourseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>
          }
          update: {
            args: Prisma.studentselectedcourseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>
          }
          deleteMany: {
            args: Prisma.studentselectedcourseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.studentselectedcourseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.studentselectedcourseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$studentselectedcoursePayload>
          }
          aggregate: {
            args: Prisma.StudentselectedcourseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentselectedcourse>
          }
          groupBy: {
            args: Prisma.studentselectedcourseGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentselectedcourseGroupByOutputType>[]
          }
          count: {
            args: Prisma.studentselectedcourseCountArgs<ExtArgs>
            result: $Utils.Optional<StudentselectedcourseCountAggregateOutputType> | number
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
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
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
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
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
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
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
  }
  export type GlobalOmitConfig = {
    adminaccount?: adminaccountOmit
    studentaccount?: studentaccountOmit
    studentpersonal?: studentpersonalOmit
    studentselectedcourse?: studentselectedcourseOmit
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
   * Count Type StudentpersonalCountOutputType
   */

  export type StudentpersonalCountOutputType = {
    studentselectedcourse: number
  }

  export type StudentpersonalCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studentselectedcourse?: boolean | StudentpersonalCountOutputTypeCountStudentselectedcourseArgs
  }

  // Custom InputTypes
  /**
   * StudentpersonalCountOutputType without action
   */
  export type StudentpersonalCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentpersonalCountOutputType
     */
    select?: StudentpersonalCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentpersonalCountOutputType without action
   */
  export type StudentpersonalCountOutputTypeCountStudentselectedcourseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: studentselectedcourseWhereInput
  }


  /**
   * Models
   */

  /**
   * Model adminaccount
   */

  export type AggregateAdminaccount = {
    _count: AdminaccountCountAggregateOutputType | null
    _min: AdminaccountMinAggregateOutputType | null
    _max: AdminaccountMaxAggregateOutputType | null
  }

  export type AdminaccountMinAggregateOutputType = {
    id: string | null
    password: string | null
    role: string | null
    createdAt: Date | null
  }

  export type AdminaccountMaxAggregateOutputType = {
    id: string | null
    password: string | null
    role: string | null
    createdAt: Date | null
  }

  export type AdminaccountCountAggregateOutputType = {
    id: number
    password: number
    role: number
    createdAt: number
    _all: number
  }


  export type AdminaccountMinAggregateInputType = {
    id?: true
    password?: true
    role?: true
    createdAt?: true
  }

  export type AdminaccountMaxAggregateInputType = {
    id?: true
    password?: true
    role?: true
    createdAt?: true
  }

  export type AdminaccountCountAggregateInputType = {
    id?: true
    password?: true
    role?: true
    createdAt?: true
    _all?: true
  }

  export type AdminaccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which adminaccount to aggregate.
     */
    where?: adminaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of adminaccounts to fetch.
     */
    orderBy?: adminaccountOrderByWithRelationInput | adminaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: adminaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` adminaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` adminaccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned adminaccounts
    **/
    _count?: true | AdminaccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdminaccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdminaccountMaxAggregateInputType
  }

  export type GetAdminaccountAggregateType<T extends AdminaccountAggregateArgs> = {
        [P in keyof T & keyof AggregateAdminaccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdminaccount[P]>
      : GetScalarType<T[P], AggregateAdminaccount[P]>
  }




  export type adminaccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: adminaccountWhereInput
    orderBy?: adminaccountOrderByWithAggregationInput | adminaccountOrderByWithAggregationInput[]
    by: AdminaccountScalarFieldEnum[] | AdminaccountScalarFieldEnum
    having?: adminaccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdminaccountCountAggregateInputType | true
    _min?: AdminaccountMinAggregateInputType
    _max?: AdminaccountMaxAggregateInputType
  }

  export type AdminaccountGroupByOutputType = {
    id: string
    password: string
    role: string
    createdAt: Date
    _count: AdminaccountCountAggregateOutputType | null
    _min: AdminaccountMinAggregateOutputType | null
    _max: AdminaccountMaxAggregateOutputType | null
  }

  type GetAdminaccountGroupByPayload<T extends adminaccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdminaccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdminaccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdminaccountGroupByOutputType[P]>
            : GetScalarType<T[P], AdminaccountGroupByOutputType[P]>
        }
      >
    >


  export type adminaccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["adminaccount"]>



  export type adminaccountSelectScalar = {
    id?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
  }

  export type adminaccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "password" | "role" | "createdAt", ExtArgs["result"]["adminaccount"]>

  export type $adminaccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "adminaccount"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      password: string
      role: string
      createdAt: Date
    }, ExtArgs["result"]["adminaccount"]>
    composites: {}
  }

  type adminaccountGetPayload<S extends boolean | null | undefined | adminaccountDefaultArgs> = $Result.GetResult<Prisma.$adminaccountPayload, S>

  type adminaccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<adminaccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdminaccountCountAggregateInputType | true
    }

  export interface adminaccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['adminaccount'], meta: { name: 'adminaccount' } }
    /**
     * Find zero or one Adminaccount that matches the filter.
     * @param {adminaccountFindUniqueArgs} args - Arguments to find a Adminaccount
     * @example
     * // Get one Adminaccount
     * const adminaccount = await prisma.adminaccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends adminaccountFindUniqueArgs>(args: SelectSubset<T, adminaccountFindUniqueArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Adminaccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {adminaccountFindUniqueOrThrowArgs} args - Arguments to find a Adminaccount
     * @example
     * // Get one Adminaccount
     * const adminaccount = await prisma.adminaccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends adminaccountFindUniqueOrThrowArgs>(args: SelectSubset<T, adminaccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Adminaccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {adminaccountFindFirstArgs} args - Arguments to find a Adminaccount
     * @example
     * // Get one Adminaccount
     * const adminaccount = await prisma.adminaccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends adminaccountFindFirstArgs>(args?: SelectSubset<T, adminaccountFindFirstArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Adminaccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {adminaccountFindFirstOrThrowArgs} args - Arguments to find a Adminaccount
     * @example
     * // Get one Adminaccount
     * const adminaccount = await prisma.adminaccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends adminaccountFindFirstOrThrowArgs>(args?: SelectSubset<T, adminaccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Adminaccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {adminaccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Adminaccounts
     * const adminaccounts = await prisma.adminaccount.findMany()
     * 
     * // Get first 10 Adminaccounts
     * const adminaccounts = await prisma.adminaccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const adminaccountWithIdOnly = await prisma.adminaccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends adminaccountFindManyArgs>(args?: SelectSubset<T, adminaccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Adminaccount.
     * @param {adminaccountCreateArgs} args - Arguments to create a Adminaccount.
     * @example
     * // Create one Adminaccount
     * const Adminaccount = await prisma.adminaccount.create({
     *   data: {
     *     // ... data to create a Adminaccount
     *   }
     * })
     * 
     */
    create<T extends adminaccountCreateArgs>(args: SelectSubset<T, adminaccountCreateArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Adminaccounts.
     * @param {adminaccountCreateManyArgs} args - Arguments to create many Adminaccounts.
     * @example
     * // Create many Adminaccounts
     * const adminaccount = await prisma.adminaccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends adminaccountCreateManyArgs>(args?: SelectSubset<T, adminaccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Adminaccount.
     * @param {adminaccountDeleteArgs} args - Arguments to delete one Adminaccount.
     * @example
     * // Delete one Adminaccount
     * const Adminaccount = await prisma.adminaccount.delete({
     *   where: {
     *     // ... filter to delete one Adminaccount
     *   }
     * })
     * 
     */
    delete<T extends adminaccountDeleteArgs>(args: SelectSubset<T, adminaccountDeleteArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Adminaccount.
     * @param {adminaccountUpdateArgs} args - Arguments to update one Adminaccount.
     * @example
     * // Update one Adminaccount
     * const adminaccount = await prisma.adminaccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends adminaccountUpdateArgs>(args: SelectSubset<T, adminaccountUpdateArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Adminaccounts.
     * @param {adminaccountDeleteManyArgs} args - Arguments to filter Adminaccounts to delete.
     * @example
     * // Delete a few Adminaccounts
     * const { count } = await prisma.adminaccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends adminaccountDeleteManyArgs>(args?: SelectSubset<T, adminaccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Adminaccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {adminaccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Adminaccounts
     * const adminaccount = await prisma.adminaccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends adminaccountUpdateManyArgs>(args: SelectSubset<T, adminaccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Adminaccount.
     * @param {adminaccountUpsertArgs} args - Arguments to update or create a Adminaccount.
     * @example
     * // Update or create a Adminaccount
     * const adminaccount = await prisma.adminaccount.upsert({
     *   create: {
     *     // ... data to create a Adminaccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Adminaccount we want to update
     *   }
     * })
     */
    upsert<T extends adminaccountUpsertArgs>(args: SelectSubset<T, adminaccountUpsertArgs<ExtArgs>>): Prisma__adminaccountClient<$Result.GetResult<Prisma.$adminaccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Adminaccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {adminaccountCountArgs} args - Arguments to filter Adminaccounts to count.
     * @example
     * // Count the number of Adminaccounts
     * const count = await prisma.adminaccount.count({
     *   where: {
     *     // ... the filter for the Adminaccounts we want to count
     *   }
     * })
    **/
    count<T extends adminaccountCountArgs>(
      args?: Subset<T, adminaccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdminaccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Adminaccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdminaccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdminaccountAggregateArgs>(args: Subset<T, AdminaccountAggregateArgs>): Prisma.PrismaPromise<GetAdminaccountAggregateType<T>>

    /**
     * Group by Adminaccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {adminaccountGroupByArgs} args - Group by arguments.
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
      T extends adminaccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: adminaccountGroupByArgs['orderBy'] }
        : { orderBy?: adminaccountGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, adminaccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdminaccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the adminaccount model
   */
  readonly fields: adminaccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for adminaccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__adminaccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the adminaccount model
   */
  interface adminaccountFieldRefs {
    readonly id: FieldRef<"adminaccount", 'String'>
    readonly password: FieldRef<"adminaccount", 'String'>
    readonly role: FieldRef<"adminaccount", 'String'>
    readonly createdAt: FieldRef<"adminaccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * adminaccount findUnique
   */
  export type adminaccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * Filter, which adminaccount to fetch.
     */
    where: adminaccountWhereUniqueInput
  }

  /**
   * adminaccount findUniqueOrThrow
   */
  export type adminaccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * Filter, which adminaccount to fetch.
     */
    where: adminaccountWhereUniqueInput
  }

  /**
   * adminaccount findFirst
   */
  export type adminaccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * Filter, which adminaccount to fetch.
     */
    where?: adminaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of adminaccounts to fetch.
     */
    orderBy?: adminaccountOrderByWithRelationInput | adminaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for adminaccounts.
     */
    cursor?: adminaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` adminaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` adminaccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of adminaccounts.
     */
    distinct?: AdminaccountScalarFieldEnum | AdminaccountScalarFieldEnum[]
  }

  /**
   * adminaccount findFirstOrThrow
   */
  export type adminaccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * Filter, which adminaccount to fetch.
     */
    where?: adminaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of adminaccounts to fetch.
     */
    orderBy?: adminaccountOrderByWithRelationInput | adminaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for adminaccounts.
     */
    cursor?: adminaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` adminaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` adminaccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of adminaccounts.
     */
    distinct?: AdminaccountScalarFieldEnum | AdminaccountScalarFieldEnum[]
  }

  /**
   * adminaccount findMany
   */
  export type adminaccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * Filter, which adminaccounts to fetch.
     */
    where?: adminaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of adminaccounts to fetch.
     */
    orderBy?: adminaccountOrderByWithRelationInput | adminaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing adminaccounts.
     */
    cursor?: adminaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` adminaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` adminaccounts.
     */
    skip?: number
    distinct?: AdminaccountScalarFieldEnum | AdminaccountScalarFieldEnum[]
  }

  /**
   * adminaccount create
   */
  export type adminaccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * The data needed to create a adminaccount.
     */
    data: XOR<adminaccountCreateInput, adminaccountUncheckedCreateInput>
  }

  /**
   * adminaccount createMany
   */
  export type adminaccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many adminaccounts.
     */
    data: adminaccountCreateManyInput | adminaccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * adminaccount update
   */
  export type adminaccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * The data needed to update a adminaccount.
     */
    data: XOR<adminaccountUpdateInput, adminaccountUncheckedUpdateInput>
    /**
     * Choose, which adminaccount to update.
     */
    where: adminaccountWhereUniqueInput
  }

  /**
   * adminaccount updateMany
   */
  export type adminaccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update adminaccounts.
     */
    data: XOR<adminaccountUpdateManyMutationInput, adminaccountUncheckedUpdateManyInput>
    /**
     * Filter which adminaccounts to update
     */
    where?: adminaccountWhereInput
    /**
     * Limit how many adminaccounts to update.
     */
    limit?: number
  }

  /**
   * adminaccount upsert
   */
  export type adminaccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * The filter to search for the adminaccount to update in case it exists.
     */
    where: adminaccountWhereUniqueInput
    /**
     * In case the adminaccount found by the `where` argument doesn't exist, create a new adminaccount with this data.
     */
    create: XOR<adminaccountCreateInput, adminaccountUncheckedCreateInput>
    /**
     * In case the adminaccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<adminaccountUpdateInput, adminaccountUncheckedUpdateInput>
  }

  /**
   * adminaccount delete
   */
  export type adminaccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
    /**
     * Filter which adminaccount to delete.
     */
    where: adminaccountWhereUniqueInput
  }

  /**
   * adminaccount deleteMany
   */
  export type adminaccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which adminaccounts to delete
     */
    where?: adminaccountWhereInput
    /**
     * Limit how many adminaccounts to delete.
     */
    limit?: number
  }

  /**
   * adminaccount without action
   */
  export type adminaccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the adminaccount
     */
    select?: adminaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the adminaccount
     */
    omit?: adminaccountOmit<ExtArgs> | null
  }


  /**
   * Model studentaccount
   */

  export type AggregateStudentaccount = {
    _count: StudentaccountCountAggregateOutputType | null
    _min: StudentaccountMinAggregateOutputType | null
    _max: StudentaccountMaxAggregateOutputType | null
  }

  export type StudentaccountMinAggregateOutputType = {
    id: string | null
    password: string | null
    role: string | null
    createdAt: Date | null
  }

  export type StudentaccountMaxAggregateOutputType = {
    id: string | null
    password: string | null
    role: string | null
    createdAt: Date | null
  }

  export type StudentaccountCountAggregateOutputType = {
    id: number
    password: number
    role: number
    createdAt: number
    _all: number
  }


  export type StudentaccountMinAggregateInputType = {
    id?: true
    password?: true
    role?: true
    createdAt?: true
  }

  export type StudentaccountMaxAggregateInputType = {
    id?: true
    password?: true
    role?: true
    createdAt?: true
  }

  export type StudentaccountCountAggregateInputType = {
    id?: true
    password?: true
    role?: true
    createdAt?: true
    _all?: true
  }

  export type StudentaccountAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which studentaccount to aggregate.
     */
    where?: studentaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentaccounts to fetch.
     */
    orderBy?: studentaccountOrderByWithRelationInput | studentaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: studentaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentaccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned studentaccounts
    **/
    _count?: true | StudentaccountCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentaccountMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentaccountMaxAggregateInputType
  }

  export type GetStudentaccountAggregateType<T extends StudentaccountAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentaccount]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentaccount[P]>
      : GetScalarType<T[P], AggregateStudentaccount[P]>
  }




  export type studentaccountGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: studentaccountWhereInput
    orderBy?: studentaccountOrderByWithAggregationInput | studentaccountOrderByWithAggregationInput[]
    by: StudentaccountScalarFieldEnum[] | StudentaccountScalarFieldEnum
    having?: studentaccountScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentaccountCountAggregateInputType | true
    _min?: StudentaccountMinAggregateInputType
    _max?: StudentaccountMaxAggregateInputType
  }

  export type StudentaccountGroupByOutputType = {
    id: string
    password: string
    role: string
    createdAt: Date
    _count: StudentaccountCountAggregateOutputType | null
    _min: StudentaccountMinAggregateOutputType | null
    _max: StudentaccountMaxAggregateOutputType | null
  }

  type GetStudentaccountGroupByPayload<T extends studentaccountGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentaccountGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentaccountGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentaccountGroupByOutputType[P]>
            : GetScalarType<T[P], StudentaccountGroupByOutputType[P]>
        }
      >
    >


  export type studentaccountSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    studentpersonal?: boolean | studentaccount$studentpersonalArgs<ExtArgs>
  }, ExtArgs["result"]["studentaccount"]>



  export type studentaccountSelectScalar = {
    id?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
  }

  export type studentaccountOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "password" | "role" | "createdAt", ExtArgs["result"]["studentaccount"]>
  export type studentaccountInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studentpersonal?: boolean | studentaccount$studentpersonalArgs<ExtArgs>
  }

  export type $studentaccountPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "studentaccount"
    objects: {
      studentpersonal: Prisma.$studentpersonalPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      password: string
      role: string
      createdAt: Date
    }, ExtArgs["result"]["studentaccount"]>
    composites: {}
  }

  type studentaccountGetPayload<S extends boolean | null | undefined | studentaccountDefaultArgs> = $Result.GetResult<Prisma.$studentaccountPayload, S>

  type studentaccountCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<studentaccountFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentaccountCountAggregateInputType | true
    }

  export interface studentaccountDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['studentaccount'], meta: { name: 'studentaccount' } }
    /**
     * Find zero or one Studentaccount that matches the filter.
     * @param {studentaccountFindUniqueArgs} args - Arguments to find a Studentaccount
     * @example
     * // Get one Studentaccount
     * const studentaccount = await prisma.studentaccount.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends studentaccountFindUniqueArgs>(args: SelectSubset<T, studentaccountFindUniqueArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Studentaccount that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {studentaccountFindUniqueOrThrowArgs} args - Arguments to find a Studentaccount
     * @example
     * // Get one Studentaccount
     * const studentaccount = await prisma.studentaccount.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends studentaccountFindUniqueOrThrowArgs>(args: SelectSubset<T, studentaccountFindUniqueOrThrowArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Studentaccount that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentaccountFindFirstArgs} args - Arguments to find a Studentaccount
     * @example
     * // Get one Studentaccount
     * const studentaccount = await prisma.studentaccount.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends studentaccountFindFirstArgs>(args?: SelectSubset<T, studentaccountFindFirstArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Studentaccount that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentaccountFindFirstOrThrowArgs} args - Arguments to find a Studentaccount
     * @example
     * // Get one Studentaccount
     * const studentaccount = await prisma.studentaccount.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends studentaccountFindFirstOrThrowArgs>(args?: SelectSubset<T, studentaccountFindFirstOrThrowArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Studentaccounts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentaccountFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Studentaccounts
     * const studentaccounts = await prisma.studentaccount.findMany()
     * 
     * // Get first 10 Studentaccounts
     * const studentaccounts = await prisma.studentaccount.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentaccountWithIdOnly = await prisma.studentaccount.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends studentaccountFindManyArgs>(args?: SelectSubset<T, studentaccountFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Studentaccount.
     * @param {studentaccountCreateArgs} args - Arguments to create a Studentaccount.
     * @example
     * // Create one Studentaccount
     * const Studentaccount = await prisma.studentaccount.create({
     *   data: {
     *     // ... data to create a Studentaccount
     *   }
     * })
     * 
     */
    create<T extends studentaccountCreateArgs>(args: SelectSubset<T, studentaccountCreateArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Studentaccounts.
     * @param {studentaccountCreateManyArgs} args - Arguments to create many Studentaccounts.
     * @example
     * // Create many Studentaccounts
     * const studentaccount = await prisma.studentaccount.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends studentaccountCreateManyArgs>(args?: SelectSubset<T, studentaccountCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Studentaccount.
     * @param {studentaccountDeleteArgs} args - Arguments to delete one Studentaccount.
     * @example
     * // Delete one Studentaccount
     * const Studentaccount = await prisma.studentaccount.delete({
     *   where: {
     *     // ... filter to delete one Studentaccount
     *   }
     * })
     * 
     */
    delete<T extends studentaccountDeleteArgs>(args: SelectSubset<T, studentaccountDeleteArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Studentaccount.
     * @param {studentaccountUpdateArgs} args - Arguments to update one Studentaccount.
     * @example
     * // Update one Studentaccount
     * const studentaccount = await prisma.studentaccount.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends studentaccountUpdateArgs>(args: SelectSubset<T, studentaccountUpdateArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Studentaccounts.
     * @param {studentaccountDeleteManyArgs} args - Arguments to filter Studentaccounts to delete.
     * @example
     * // Delete a few Studentaccounts
     * const { count } = await prisma.studentaccount.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends studentaccountDeleteManyArgs>(args?: SelectSubset<T, studentaccountDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Studentaccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentaccountUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Studentaccounts
     * const studentaccount = await prisma.studentaccount.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends studentaccountUpdateManyArgs>(args: SelectSubset<T, studentaccountUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Studentaccount.
     * @param {studentaccountUpsertArgs} args - Arguments to update or create a Studentaccount.
     * @example
     * // Update or create a Studentaccount
     * const studentaccount = await prisma.studentaccount.upsert({
     *   create: {
     *     // ... data to create a Studentaccount
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Studentaccount we want to update
     *   }
     * })
     */
    upsert<T extends studentaccountUpsertArgs>(args: SelectSubset<T, studentaccountUpsertArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Studentaccounts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentaccountCountArgs} args - Arguments to filter Studentaccounts to count.
     * @example
     * // Count the number of Studentaccounts
     * const count = await prisma.studentaccount.count({
     *   where: {
     *     // ... the filter for the Studentaccounts we want to count
     *   }
     * })
    **/
    count<T extends studentaccountCountArgs>(
      args?: Subset<T, studentaccountCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentaccountCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Studentaccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentaccountAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends StudentaccountAggregateArgs>(args: Subset<T, StudentaccountAggregateArgs>): Prisma.PrismaPromise<GetStudentaccountAggregateType<T>>

    /**
     * Group by Studentaccount.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentaccountGroupByArgs} args - Group by arguments.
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
      T extends studentaccountGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: studentaccountGroupByArgs['orderBy'] }
        : { orderBy?: studentaccountGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, studentaccountGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentaccountGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the studentaccount model
   */
  readonly fields: studentaccountFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for studentaccount.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__studentaccountClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    studentpersonal<T extends studentaccount$studentpersonalArgs<ExtArgs> = {}>(args?: Subset<T, studentaccount$studentpersonalArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the studentaccount model
   */
  interface studentaccountFieldRefs {
    readonly id: FieldRef<"studentaccount", 'String'>
    readonly password: FieldRef<"studentaccount", 'String'>
    readonly role: FieldRef<"studentaccount", 'String'>
    readonly createdAt: FieldRef<"studentaccount", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * studentaccount findUnique
   */
  export type studentaccountFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * Filter, which studentaccount to fetch.
     */
    where: studentaccountWhereUniqueInput
  }

  /**
   * studentaccount findUniqueOrThrow
   */
  export type studentaccountFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * Filter, which studentaccount to fetch.
     */
    where: studentaccountWhereUniqueInput
  }

  /**
   * studentaccount findFirst
   */
  export type studentaccountFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * Filter, which studentaccount to fetch.
     */
    where?: studentaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentaccounts to fetch.
     */
    orderBy?: studentaccountOrderByWithRelationInput | studentaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for studentaccounts.
     */
    cursor?: studentaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentaccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of studentaccounts.
     */
    distinct?: StudentaccountScalarFieldEnum | StudentaccountScalarFieldEnum[]
  }

  /**
   * studentaccount findFirstOrThrow
   */
  export type studentaccountFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * Filter, which studentaccount to fetch.
     */
    where?: studentaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentaccounts to fetch.
     */
    orderBy?: studentaccountOrderByWithRelationInput | studentaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for studentaccounts.
     */
    cursor?: studentaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentaccounts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of studentaccounts.
     */
    distinct?: StudentaccountScalarFieldEnum | StudentaccountScalarFieldEnum[]
  }

  /**
   * studentaccount findMany
   */
  export type studentaccountFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * Filter, which studentaccounts to fetch.
     */
    where?: studentaccountWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentaccounts to fetch.
     */
    orderBy?: studentaccountOrderByWithRelationInput | studentaccountOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing studentaccounts.
     */
    cursor?: studentaccountWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentaccounts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentaccounts.
     */
    skip?: number
    distinct?: StudentaccountScalarFieldEnum | StudentaccountScalarFieldEnum[]
  }

  /**
   * studentaccount create
   */
  export type studentaccountCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * The data needed to create a studentaccount.
     */
    data: XOR<studentaccountCreateInput, studentaccountUncheckedCreateInput>
  }

  /**
   * studentaccount createMany
   */
  export type studentaccountCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many studentaccounts.
     */
    data: studentaccountCreateManyInput | studentaccountCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * studentaccount update
   */
  export type studentaccountUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * The data needed to update a studentaccount.
     */
    data: XOR<studentaccountUpdateInput, studentaccountUncheckedUpdateInput>
    /**
     * Choose, which studentaccount to update.
     */
    where: studentaccountWhereUniqueInput
  }

  /**
   * studentaccount updateMany
   */
  export type studentaccountUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update studentaccounts.
     */
    data: XOR<studentaccountUpdateManyMutationInput, studentaccountUncheckedUpdateManyInput>
    /**
     * Filter which studentaccounts to update
     */
    where?: studentaccountWhereInput
    /**
     * Limit how many studentaccounts to update.
     */
    limit?: number
  }

  /**
   * studentaccount upsert
   */
  export type studentaccountUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * The filter to search for the studentaccount to update in case it exists.
     */
    where: studentaccountWhereUniqueInput
    /**
     * In case the studentaccount found by the `where` argument doesn't exist, create a new studentaccount with this data.
     */
    create: XOR<studentaccountCreateInput, studentaccountUncheckedCreateInput>
    /**
     * In case the studentaccount was found with the provided `where` argument, update it with this data.
     */
    update: XOR<studentaccountUpdateInput, studentaccountUncheckedUpdateInput>
  }

  /**
   * studentaccount delete
   */
  export type studentaccountDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
    /**
     * Filter which studentaccount to delete.
     */
    where: studentaccountWhereUniqueInput
  }

  /**
   * studentaccount deleteMany
   */
  export type studentaccountDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which studentaccounts to delete
     */
    where?: studentaccountWhereInput
    /**
     * Limit how many studentaccounts to delete.
     */
    limit?: number
  }

  /**
   * studentaccount.studentpersonal
   */
  export type studentaccount$studentpersonalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    where?: studentpersonalWhereInput
  }

  /**
   * studentaccount without action
   */
  export type studentaccountDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentaccount
     */
    select?: studentaccountSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentaccount
     */
    omit?: studentaccountOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentaccountInclude<ExtArgs> | null
  }


  /**
   * Model studentpersonal
   */

  export type AggregateStudentpersonal = {
    _count: StudentpersonalCountAggregateOutputType | null
    _avg: StudentpersonalAvgAggregateOutputType | null
    _sum: StudentpersonalSumAggregateOutputType | null
    _min: StudentpersonalMinAggregateOutputType | null
    _max: StudentpersonalMaxAggregateOutputType | null
  }

  export type StudentpersonalAvgAggregateOutputType = {
    gpa: number | null
    intellectualScore: number | null
    totalCredits: number | null
  }

  export type StudentpersonalSumAggregateOutputType = {
    gpa: number | null
    intellectualScore: number | null
    totalCredits: number | null
  }

  export type StudentpersonalMinAggregateOutputType = {
    id: string | null
    academicStatus: string | null
    gpa: number | null
    intellectualScore: number | null
    totalCredits: number | null
    retakeStatus: string | null
  }

  export type StudentpersonalMaxAggregateOutputType = {
    id: string | null
    academicStatus: string | null
    gpa: number | null
    intellectualScore: number | null
    totalCredits: number | null
    retakeStatus: string | null
  }

  export type StudentpersonalCountAggregateOutputType = {
    id: number
    academicStatus: number
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: number
    _all: number
  }


  export type StudentpersonalAvgAggregateInputType = {
    gpa?: true
    intellectualScore?: true
    totalCredits?: true
  }

  export type StudentpersonalSumAggregateInputType = {
    gpa?: true
    intellectualScore?: true
    totalCredits?: true
  }

  export type StudentpersonalMinAggregateInputType = {
    id?: true
    academicStatus?: true
    gpa?: true
    intellectualScore?: true
    totalCredits?: true
    retakeStatus?: true
  }

  export type StudentpersonalMaxAggregateInputType = {
    id?: true
    academicStatus?: true
    gpa?: true
    intellectualScore?: true
    totalCredits?: true
    retakeStatus?: true
  }

  export type StudentpersonalCountAggregateInputType = {
    id?: true
    academicStatus?: true
    gpa?: true
    intellectualScore?: true
    totalCredits?: true
    retakeStatus?: true
    _all?: true
  }

  export type StudentpersonalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which studentpersonal to aggregate.
     */
    where?: studentpersonalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentpersonals to fetch.
     */
    orderBy?: studentpersonalOrderByWithRelationInput | studentpersonalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: studentpersonalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentpersonals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentpersonals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned studentpersonals
    **/
    _count?: true | StudentpersonalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentpersonalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentpersonalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentpersonalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentpersonalMaxAggregateInputType
  }

  export type GetStudentpersonalAggregateType<T extends StudentpersonalAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentpersonal]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentpersonal[P]>
      : GetScalarType<T[P], AggregateStudentpersonal[P]>
  }




  export type studentpersonalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: studentpersonalWhereInput
    orderBy?: studentpersonalOrderByWithAggregationInput | studentpersonalOrderByWithAggregationInput[]
    by: StudentpersonalScalarFieldEnum[] | StudentpersonalScalarFieldEnum
    having?: studentpersonalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentpersonalCountAggregateInputType | true
    _avg?: StudentpersonalAvgAggregateInputType
    _sum?: StudentpersonalSumAggregateInputType
    _min?: StudentpersonalMinAggregateInputType
    _max?: StudentpersonalMaxAggregateInputType
  }

  export type StudentpersonalGroupByOutputType = {
    id: string
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
    _count: StudentpersonalCountAggregateOutputType | null
    _avg: StudentpersonalAvgAggregateOutputType | null
    _sum: StudentpersonalSumAggregateOutputType | null
    _min: StudentpersonalMinAggregateOutputType | null
    _max: StudentpersonalMaxAggregateOutputType | null
  }

  type GetStudentpersonalGroupByPayload<T extends studentpersonalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentpersonalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentpersonalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentpersonalGroupByOutputType[P]>
            : GetScalarType<T[P], StudentpersonalGroupByOutputType[P]>
        }
      >
    >


  export type studentpersonalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    academicStatus?: boolean
    gpa?: boolean
    intellectualScore?: boolean
    totalCredits?: boolean
    retakeStatus?: boolean
    studentaccount?: boolean | studentaccountDefaultArgs<ExtArgs>
    studentselectedcourse?: boolean | studentpersonal$studentselectedcourseArgs<ExtArgs>
    _count?: boolean | StudentpersonalCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentpersonal"]>



  export type studentpersonalSelectScalar = {
    id?: boolean
    academicStatus?: boolean
    gpa?: boolean
    intellectualScore?: boolean
    totalCredits?: boolean
    retakeStatus?: boolean
  }

  export type studentpersonalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "academicStatus" | "gpa" | "intellectualScore" | "totalCredits" | "retakeStatus", ExtArgs["result"]["studentpersonal"]>
  export type studentpersonalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studentaccount?: boolean | studentaccountDefaultArgs<ExtArgs>
    studentselectedcourse?: boolean | studentpersonal$studentselectedcourseArgs<ExtArgs>
    _count?: boolean | StudentpersonalCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $studentpersonalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "studentpersonal"
    objects: {
      studentaccount: Prisma.$studentaccountPayload<ExtArgs>
      studentselectedcourse: Prisma.$studentselectedcoursePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      academicStatus: string
      gpa: number
      intellectualScore: number
      totalCredits: number
      retakeStatus: string
    }, ExtArgs["result"]["studentpersonal"]>
    composites: {}
  }

  type studentpersonalGetPayload<S extends boolean | null | undefined | studentpersonalDefaultArgs> = $Result.GetResult<Prisma.$studentpersonalPayload, S>

  type studentpersonalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<studentpersonalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentpersonalCountAggregateInputType | true
    }

  export interface studentpersonalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['studentpersonal'], meta: { name: 'studentpersonal' } }
    /**
     * Find zero or one Studentpersonal that matches the filter.
     * @param {studentpersonalFindUniqueArgs} args - Arguments to find a Studentpersonal
     * @example
     * // Get one Studentpersonal
     * const studentpersonal = await prisma.studentpersonal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends studentpersonalFindUniqueArgs>(args: SelectSubset<T, studentpersonalFindUniqueArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Studentpersonal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {studentpersonalFindUniqueOrThrowArgs} args - Arguments to find a Studentpersonal
     * @example
     * // Get one Studentpersonal
     * const studentpersonal = await prisma.studentpersonal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends studentpersonalFindUniqueOrThrowArgs>(args: SelectSubset<T, studentpersonalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Studentpersonal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentpersonalFindFirstArgs} args - Arguments to find a Studentpersonal
     * @example
     * // Get one Studentpersonal
     * const studentpersonal = await prisma.studentpersonal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends studentpersonalFindFirstArgs>(args?: SelectSubset<T, studentpersonalFindFirstArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Studentpersonal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentpersonalFindFirstOrThrowArgs} args - Arguments to find a Studentpersonal
     * @example
     * // Get one Studentpersonal
     * const studentpersonal = await prisma.studentpersonal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends studentpersonalFindFirstOrThrowArgs>(args?: SelectSubset<T, studentpersonalFindFirstOrThrowArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Studentpersonals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentpersonalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Studentpersonals
     * const studentpersonals = await prisma.studentpersonal.findMany()
     * 
     * // Get first 10 Studentpersonals
     * const studentpersonals = await prisma.studentpersonal.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentpersonalWithIdOnly = await prisma.studentpersonal.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends studentpersonalFindManyArgs>(args?: SelectSubset<T, studentpersonalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Studentpersonal.
     * @param {studentpersonalCreateArgs} args - Arguments to create a Studentpersonal.
     * @example
     * // Create one Studentpersonal
     * const Studentpersonal = await prisma.studentpersonal.create({
     *   data: {
     *     // ... data to create a Studentpersonal
     *   }
     * })
     * 
     */
    create<T extends studentpersonalCreateArgs>(args: SelectSubset<T, studentpersonalCreateArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Studentpersonals.
     * @param {studentpersonalCreateManyArgs} args - Arguments to create many Studentpersonals.
     * @example
     * // Create many Studentpersonals
     * const studentpersonal = await prisma.studentpersonal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends studentpersonalCreateManyArgs>(args?: SelectSubset<T, studentpersonalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Studentpersonal.
     * @param {studentpersonalDeleteArgs} args - Arguments to delete one Studentpersonal.
     * @example
     * // Delete one Studentpersonal
     * const Studentpersonal = await prisma.studentpersonal.delete({
     *   where: {
     *     // ... filter to delete one Studentpersonal
     *   }
     * })
     * 
     */
    delete<T extends studentpersonalDeleteArgs>(args: SelectSubset<T, studentpersonalDeleteArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Studentpersonal.
     * @param {studentpersonalUpdateArgs} args - Arguments to update one Studentpersonal.
     * @example
     * // Update one Studentpersonal
     * const studentpersonal = await prisma.studentpersonal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends studentpersonalUpdateArgs>(args: SelectSubset<T, studentpersonalUpdateArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Studentpersonals.
     * @param {studentpersonalDeleteManyArgs} args - Arguments to filter Studentpersonals to delete.
     * @example
     * // Delete a few Studentpersonals
     * const { count } = await prisma.studentpersonal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends studentpersonalDeleteManyArgs>(args?: SelectSubset<T, studentpersonalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Studentpersonals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentpersonalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Studentpersonals
     * const studentpersonal = await prisma.studentpersonal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends studentpersonalUpdateManyArgs>(args: SelectSubset<T, studentpersonalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Studentpersonal.
     * @param {studentpersonalUpsertArgs} args - Arguments to update or create a Studentpersonal.
     * @example
     * // Update or create a Studentpersonal
     * const studentpersonal = await prisma.studentpersonal.upsert({
     *   create: {
     *     // ... data to create a Studentpersonal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Studentpersonal we want to update
     *   }
     * })
     */
    upsert<T extends studentpersonalUpsertArgs>(args: SelectSubset<T, studentpersonalUpsertArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Studentpersonals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentpersonalCountArgs} args - Arguments to filter Studentpersonals to count.
     * @example
     * // Count the number of Studentpersonals
     * const count = await prisma.studentpersonal.count({
     *   where: {
     *     // ... the filter for the Studentpersonals we want to count
     *   }
     * })
    **/
    count<T extends studentpersonalCountArgs>(
      args?: Subset<T, studentpersonalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentpersonalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Studentpersonal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentpersonalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends StudentpersonalAggregateArgs>(args: Subset<T, StudentpersonalAggregateArgs>): Prisma.PrismaPromise<GetStudentpersonalAggregateType<T>>

    /**
     * Group by Studentpersonal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentpersonalGroupByArgs} args - Group by arguments.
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
      T extends studentpersonalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: studentpersonalGroupByArgs['orderBy'] }
        : { orderBy?: studentpersonalGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, studentpersonalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentpersonalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the studentpersonal model
   */
  readonly fields: studentpersonalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for studentpersonal.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__studentpersonalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    studentaccount<T extends studentaccountDefaultArgs<ExtArgs> = {}>(args?: Subset<T, studentaccountDefaultArgs<ExtArgs>>): Prisma__studentaccountClient<$Result.GetResult<Prisma.$studentaccountPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    studentselectedcourse<T extends studentpersonal$studentselectedcourseArgs<ExtArgs> = {}>(args?: Subset<T, studentpersonal$studentselectedcourseArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the studentpersonal model
   */
  interface studentpersonalFieldRefs {
    readonly id: FieldRef<"studentpersonal", 'String'>
    readonly academicStatus: FieldRef<"studentpersonal", 'String'>
    readonly gpa: FieldRef<"studentpersonal", 'Float'>
    readonly intellectualScore: FieldRef<"studentpersonal", 'Float'>
    readonly totalCredits: FieldRef<"studentpersonal", 'Int'>
    readonly retakeStatus: FieldRef<"studentpersonal", 'String'>
  }
    

  // Custom InputTypes
  /**
   * studentpersonal findUnique
   */
  export type studentpersonalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * Filter, which studentpersonal to fetch.
     */
    where: studentpersonalWhereUniqueInput
  }

  /**
   * studentpersonal findUniqueOrThrow
   */
  export type studentpersonalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * Filter, which studentpersonal to fetch.
     */
    where: studentpersonalWhereUniqueInput
  }

  /**
   * studentpersonal findFirst
   */
  export type studentpersonalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * Filter, which studentpersonal to fetch.
     */
    where?: studentpersonalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentpersonals to fetch.
     */
    orderBy?: studentpersonalOrderByWithRelationInput | studentpersonalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for studentpersonals.
     */
    cursor?: studentpersonalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentpersonals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentpersonals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of studentpersonals.
     */
    distinct?: StudentpersonalScalarFieldEnum | StudentpersonalScalarFieldEnum[]
  }

  /**
   * studentpersonal findFirstOrThrow
   */
  export type studentpersonalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * Filter, which studentpersonal to fetch.
     */
    where?: studentpersonalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentpersonals to fetch.
     */
    orderBy?: studentpersonalOrderByWithRelationInput | studentpersonalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for studentpersonals.
     */
    cursor?: studentpersonalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentpersonals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentpersonals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of studentpersonals.
     */
    distinct?: StudentpersonalScalarFieldEnum | StudentpersonalScalarFieldEnum[]
  }

  /**
   * studentpersonal findMany
   */
  export type studentpersonalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * Filter, which studentpersonals to fetch.
     */
    where?: studentpersonalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentpersonals to fetch.
     */
    orderBy?: studentpersonalOrderByWithRelationInput | studentpersonalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing studentpersonals.
     */
    cursor?: studentpersonalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentpersonals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentpersonals.
     */
    skip?: number
    distinct?: StudentpersonalScalarFieldEnum | StudentpersonalScalarFieldEnum[]
  }

  /**
   * studentpersonal create
   */
  export type studentpersonalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * The data needed to create a studentpersonal.
     */
    data: XOR<studentpersonalCreateInput, studentpersonalUncheckedCreateInput>
  }

  /**
   * studentpersonal createMany
   */
  export type studentpersonalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many studentpersonals.
     */
    data: studentpersonalCreateManyInput | studentpersonalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * studentpersonal update
   */
  export type studentpersonalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * The data needed to update a studentpersonal.
     */
    data: XOR<studentpersonalUpdateInput, studentpersonalUncheckedUpdateInput>
    /**
     * Choose, which studentpersonal to update.
     */
    where: studentpersonalWhereUniqueInput
  }

  /**
   * studentpersonal updateMany
   */
  export type studentpersonalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update studentpersonals.
     */
    data: XOR<studentpersonalUpdateManyMutationInput, studentpersonalUncheckedUpdateManyInput>
    /**
     * Filter which studentpersonals to update
     */
    where?: studentpersonalWhereInput
    /**
     * Limit how many studentpersonals to update.
     */
    limit?: number
  }

  /**
   * studentpersonal upsert
   */
  export type studentpersonalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * The filter to search for the studentpersonal to update in case it exists.
     */
    where: studentpersonalWhereUniqueInput
    /**
     * In case the studentpersonal found by the `where` argument doesn't exist, create a new studentpersonal with this data.
     */
    create: XOR<studentpersonalCreateInput, studentpersonalUncheckedCreateInput>
    /**
     * In case the studentpersonal was found with the provided `where` argument, update it with this data.
     */
    update: XOR<studentpersonalUpdateInput, studentpersonalUncheckedUpdateInput>
  }

  /**
   * studentpersonal delete
   */
  export type studentpersonalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
    /**
     * Filter which studentpersonal to delete.
     */
    where: studentpersonalWhereUniqueInput
  }

  /**
   * studentpersonal deleteMany
   */
  export type studentpersonalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which studentpersonals to delete
     */
    where?: studentpersonalWhereInput
    /**
     * Limit how many studentpersonals to delete.
     */
    limit?: number
  }

  /**
   * studentpersonal.studentselectedcourse
   */
  export type studentpersonal$studentselectedcourseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    where?: studentselectedcourseWhereInput
    orderBy?: studentselectedcourseOrderByWithRelationInput | studentselectedcourseOrderByWithRelationInput[]
    cursor?: studentselectedcourseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentselectedcourseScalarFieldEnum | StudentselectedcourseScalarFieldEnum[]
  }

  /**
   * studentpersonal without action
   */
  export type studentpersonalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentpersonal
     */
    select?: studentpersonalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentpersonal
     */
    omit?: studentpersonalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentpersonalInclude<ExtArgs> | null
  }


  /**
   * Model studentselectedcourse
   */

  export type AggregateStudentselectedcourse = {
    _count: StudentselectedcourseCountAggregateOutputType | null
    _avg: StudentselectedcourseAvgAggregateOutputType | null
    _sum: StudentselectedcourseSumAggregateOutputType | null
    _min: StudentselectedcourseMinAggregateOutputType | null
    _max: StudentselectedcourseMaxAggregateOutputType | null
  }

  export type StudentselectedcourseAvgAggregateOutputType = {
    id: number | null
    credits: number | null
  }

  export type StudentselectedcourseSumAggregateOutputType = {
    id: number | null
    credits: number | null
  }

  export type StudentselectedcourseMinAggregateOutputType = {
    id: number | null
    studentId: string | null
    courseName: string | null
    courseType: string | null
    courseCategory: string | null
    credits: number | null
  }

  export type StudentselectedcourseMaxAggregateOutputType = {
    id: number | null
    studentId: string | null
    courseName: string | null
    courseType: string | null
    courseCategory: string | null
    credits: number | null
  }

  export type StudentselectedcourseCountAggregateOutputType = {
    id: number
    studentId: number
    courseName: number
    courseType: number
    courseCategory: number
    credits: number
    _all: number
  }


  export type StudentselectedcourseAvgAggregateInputType = {
    id?: true
    credits?: true
  }

  export type StudentselectedcourseSumAggregateInputType = {
    id?: true
    credits?: true
  }

  export type StudentselectedcourseMinAggregateInputType = {
    id?: true
    studentId?: true
    courseName?: true
    courseType?: true
    courseCategory?: true
    credits?: true
  }

  export type StudentselectedcourseMaxAggregateInputType = {
    id?: true
    studentId?: true
    courseName?: true
    courseType?: true
    courseCategory?: true
    credits?: true
  }

  export type StudentselectedcourseCountAggregateInputType = {
    id?: true
    studentId?: true
    courseName?: true
    courseType?: true
    courseCategory?: true
    credits?: true
    _all?: true
  }

  export type StudentselectedcourseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which studentselectedcourse to aggregate.
     */
    where?: studentselectedcourseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentselectedcourses to fetch.
     */
    orderBy?: studentselectedcourseOrderByWithRelationInput | studentselectedcourseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: studentselectedcourseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentselectedcourses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentselectedcourses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned studentselectedcourses
    **/
    _count?: true | StudentselectedcourseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentselectedcourseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentselectedcourseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentselectedcourseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentselectedcourseMaxAggregateInputType
  }

  export type GetStudentselectedcourseAggregateType<T extends StudentselectedcourseAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentselectedcourse]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentselectedcourse[P]>
      : GetScalarType<T[P], AggregateStudentselectedcourse[P]>
  }




  export type studentselectedcourseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: studentselectedcourseWhereInput
    orderBy?: studentselectedcourseOrderByWithAggregationInput | studentselectedcourseOrderByWithAggregationInput[]
    by: StudentselectedcourseScalarFieldEnum[] | StudentselectedcourseScalarFieldEnum
    having?: studentselectedcourseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentselectedcourseCountAggregateInputType | true
    _avg?: StudentselectedcourseAvgAggregateInputType
    _sum?: StudentselectedcourseSumAggregateInputType
    _min?: StudentselectedcourseMinAggregateInputType
    _max?: StudentselectedcourseMaxAggregateInputType
  }

  export type StudentselectedcourseGroupByOutputType = {
    id: number
    studentId: string
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
    _count: StudentselectedcourseCountAggregateOutputType | null
    _avg: StudentselectedcourseAvgAggregateOutputType | null
    _sum: StudentselectedcourseSumAggregateOutputType | null
    _min: StudentselectedcourseMinAggregateOutputType | null
    _max: StudentselectedcourseMaxAggregateOutputType | null
  }

  type GetStudentselectedcourseGroupByPayload<T extends studentselectedcourseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentselectedcourseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentselectedcourseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentselectedcourseGroupByOutputType[P]>
            : GetScalarType<T[P], StudentselectedcourseGroupByOutputType[P]>
        }
      >
    >


  export type studentselectedcourseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    courseName?: boolean
    courseType?: boolean
    courseCategory?: boolean
    credits?: boolean
    studentpersonal?: boolean | studentpersonalDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentselectedcourse"]>



  export type studentselectedcourseSelectScalar = {
    id?: boolean
    studentId?: boolean
    courseName?: boolean
    courseType?: boolean
    courseCategory?: boolean
    credits?: boolean
  }

  export type studentselectedcourseOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "studentId" | "courseName" | "courseType" | "courseCategory" | "credits", ExtArgs["result"]["studentselectedcourse"]>
  export type studentselectedcourseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    studentpersonal?: boolean | studentpersonalDefaultArgs<ExtArgs>
  }

  export type $studentselectedcoursePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "studentselectedcourse"
    objects: {
      studentpersonal: Prisma.$studentpersonalPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      studentId: string
      courseName: string
      courseType: string
      courseCategory: string
      credits: number
    }, ExtArgs["result"]["studentselectedcourse"]>
    composites: {}
  }

  type studentselectedcourseGetPayload<S extends boolean | null | undefined | studentselectedcourseDefaultArgs> = $Result.GetResult<Prisma.$studentselectedcoursePayload, S>

  type studentselectedcourseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<studentselectedcourseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: StudentselectedcourseCountAggregateInputType | true
    }

  export interface studentselectedcourseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['studentselectedcourse'], meta: { name: 'studentselectedcourse' } }
    /**
     * Find zero or one Studentselectedcourse that matches the filter.
     * @param {studentselectedcourseFindUniqueArgs} args - Arguments to find a Studentselectedcourse
     * @example
     * // Get one Studentselectedcourse
     * const studentselectedcourse = await prisma.studentselectedcourse.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends studentselectedcourseFindUniqueArgs>(args: SelectSubset<T, studentselectedcourseFindUniqueArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Studentselectedcourse that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {studentselectedcourseFindUniqueOrThrowArgs} args - Arguments to find a Studentselectedcourse
     * @example
     * // Get one Studentselectedcourse
     * const studentselectedcourse = await prisma.studentselectedcourse.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends studentselectedcourseFindUniqueOrThrowArgs>(args: SelectSubset<T, studentselectedcourseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Studentselectedcourse that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentselectedcourseFindFirstArgs} args - Arguments to find a Studentselectedcourse
     * @example
     * // Get one Studentselectedcourse
     * const studentselectedcourse = await prisma.studentselectedcourse.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends studentselectedcourseFindFirstArgs>(args?: SelectSubset<T, studentselectedcourseFindFirstArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Studentselectedcourse that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentselectedcourseFindFirstOrThrowArgs} args - Arguments to find a Studentselectedcourse
     * @example
     * // Get one Studentselectedcourse
     * const studentselectedcourse = await prisma.studentselectedcourse.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends studentselectedcourseFindFirstOrThrowArgs>(args?: SelectSubset<T, studentselectedcourseFindFirstOrThrowArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Studentselectedcourses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentselectedcourseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Studentselectedcourses
     * const studentselectedcourses = await prisma.studentselectedcourse.findMany()
     * 
     * // Get first 10 Studentselectedcourses
     * const studentselectedcourses = await prisma.studentselectedcourse.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentselectedcourseWithIdOnly = await prisma.studentselectedcourse.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends studentselectedcourseFindManyArgs>(args?: SelectSubset<T, studentselectedcourseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Studentselectedcourse.
     * @param {studentselectedcourseCreateArgs} args - Arguments to create a Studentselectedcourse.
     * @example
     * // Create one Studentselectedcourse
     * const Studentselectedcourse = await prisma.studentselectedcourse.create({
     *   data: {
     *     // ... data to create a Studentselectedcourse
     *   }
     * })
     * 
     */
    create<T extends studentselectedcourseCreateArgs>(args: SelectSubset<T, studentselectedcourseCreateArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Studentselectedcourses.
     * @param {studentselectedcourseCreateManyArgs} args - Arguments to create many Studentselectedcourses.
     * @example
     * // Create many Studentselectedcourses
     * const studentselectedcourse = await prisma.studentselectedcourse.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends studentselectedcourseCreateManyArgs>(args?: SelectSubset<T, studentselectedcourseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Studentselectedcourse.
     * @param {studentselectedcourseDeleteArgs} args - Arguments to delete one Studentselectedcourse.
     * @example
     * // Delete one Studentselectedcourse
     * const Studentselectedcourse = await prisma.studentselectedcourse.delete({
     *   where: {
     *     // ... filter to delete one Studentselectedcourse
     *   }
     * })
     * 
     */
    delete<T extends studentselectedcourseDeleteArgs>(args: SelectSubset<T, studentselectedcourseDeleteArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Studentselectedcourse.
     * @param {studentselectedcourseUpdateArgs} args - Arguments to update one Studentselectedcourse.
     * @example
     * // Update one Studentselectedcourse
     * const studentselectedcourse = await prisma.studentselectedcourse.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends studentselectedcourseUpdateArgs>(args: SelectSubset<T, studentselectedcourseUpdateArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Studentselectedcourses.
     * @param {studentselectedcourseDeleteManyArgs} args - Arguments to filter Studentselectedcourses to delete.
     * @example
     * // Delete a few Studentselectedcourses
     * const { count } = await prisma.studentselectedcourse.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends studentselectedcourseDeleteManyArgs>(args?: SelectSubset<T, studentselectedcourseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Studentselectedcourses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentselectedcourseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Studentselectedcourses
     * const studentselectedcourse = await prisma.studentselectedcourse.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends studentselectedcourseUpdateManyArgs>(args: SelectSubset<T, studentselectedcourseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Studentselectedcourse.
     * @param {studentselectedcourseUpsertArgs} args - Arguments to update or create a Studentselectedcourse.
     * @example
     * // Update or create a Studentselectedcourse
     * const studentselectedcourse = await prisma.studentselectedcourse.upsert({
     *   create: {
     *     // ... data to create a Studentselectedcourse
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Studentselectedcourse we want to update
     *   }
     * })
     */
    upsert<T extends studentselectedcourseUpsertArgs>(args: SelectSubset<T, studentselectedcourseUpsertArgs<ExtArgs>>): Prisma__studentselectedcourseClient<$Result.GetResult<Prisma.$studentselectedcoursePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Studentselectedcourses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentselectedcourseCountArgs} args - Arguments to filter Studentselectedcourses to count.
     * @example
     * // Count the number of Studentselectedcourses
     * const count = await prisma.studentselectedcourse.count({
     *   where: {
     *     // ... the filter for the Studentselectedcourses we want to count
     *   }
     * })
    **/
    count<T extends studentselectedcourseCountArgs>(
      args?: Subset<T, studentselectedcourseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentselectedcourseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Studentselectedcourse.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentselectedcourseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends StudentselectedcourseAggregateArgs>(args: Subset<T, StudentselectedcourseAggregateArgs>): Prisma.PrismaPromise<GetStudentselectedcourseAggregateType<T>>

    /**
     * Group by Studentselectedcourse.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {studentselectedcourseGroupByArgs} args - Group by arguments.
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
      T extends studentselectedcourseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: studentselectedcourseGroupByArgs['orderBy'] }
        : { orderBy?: studentselectedcourseGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, studentselectedcourseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentselectedcourseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the studentselectedcourse model
   */
  readonly fields: studentselectedcourseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for studentselectedcourse.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__studentselectedcourseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    studentpersonal<T extends studentpersonalDefaultArgs<ExtArgs> = {}>(args?: Subset<T, studentpersonalDefaultArgs<ExtArgs>>): Prisma__studentpersonalClient<$Result.GetResult<Prisma.$studentpersonalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the studentselectedcourse model
   */
  interface studentselectedcourseFieldRefs {
    readonly id: FieldRef<"studentselectedcourse", 'Int'>
    readonly studentId: FieldRef<"studentselectedcourse", 'String'>
    readonly courseName: FieldRef<"studentselectedcourse", 'String'>
    readonly courseType: FieldRef<"studentselectedcourse", 'String'>
    readonly courseCategory: FieldRef<"studentselectedcourse", 'String'>
    readonly credits: FieldRef<"studentselectedcourse", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * studentselectedcourse findUnique
   */
  export type studentselectedcourseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * Filter, which studentselectedcourse to fetch.
     */
    where: studentselectedcourseWhereUniqueInput
  }

  /**
   * studentselectedcourse findUniqueOrThrow
   */
  export type studentselectedcourseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * Filter, which studentselectedcourse to fetch.
     */
    where: studentselectedcourseWhereUniqueInput
  }

  /**
   * studentselectedcourse findFirst
   */
  export type studentselectedcourseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * Filter, which studentselectedcourse to fetch.
     */
    where?: studentselectedcourseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentselectedcourses to fetch.
     */
    orderBy?: studentselectedcourseOrderByWithRelationInput | studentselectedcourseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for studentselectedcourses.
     */
    cursor?: studentselectedcourseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentselectedcourses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentselectedcourses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of studentselectedcourses.
     */
    distinct?: StudentselectedcourseScalarFieldEnum | StudentselectedcourseScalarFieldEnum[]
  }

  /**
   * studentselectedcourse findFirstOrThrow
   */
  export type studentselectedcourseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * Filter, which studentselectedcourse to fetch.
     */
    where?: studentselectedcourseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentselectedcourses to fetch.
     */
    orderBy?: studentselectedcourseOrderByWithRelationInput | studentselectedcourseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for studentselectedcourses.
     */
    cursor?: studentselectedcourseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentselectedcourses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentselectedcourses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of studentselectedcourses.
     */
    distinct?: StudentselectedcourseScalarFieldEnum | StudentselectedcourseScalarFieldEnum[]
  }

  /**
   * studentselectedcourse findMany
   */
  export type studentselectedcourseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * Filter, which studentselectedcourses to fetch.
     */
    where?: studentselectedcourseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of studentselectedcourses to fetch.
     */
    orderBy?: studentselectedcourseOrderByWithRelationInput | studentselectedcourseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing studentselectedcourses.
     */
    cursor?: studentselectedcourseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` studentselectedcourses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` studentselectedcourses.
     */
    skip?: number
    distinct?: StudentselectedcourseScalarFieldEnum | StudentselectedcourseScalarFieldEnum[]
  }

  /**
   * studentselectedcourse create
   */
  export type studentselectedcourseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * The data needed to create a studentselectedcourse.
     */
    data: XOR<studentselectedcourseCreateInput, studentselectedcourseUncheckedCreateInput>
  }

  /**
   * studentselectedcourse createMany
   */
  export type studentselectedcourseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many studentselectedcourses.
     */
    data: studentselectedcourseCreateManyInput | studentselectedcourseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * studentselectedcourse update
   */
  export type studentselectedcourseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * The data needed to update a studentselectedcourse.
     */
    data: XOR<studentselectedcourseUpdateInput, studentselectedcourseUncheckedUpdateInput>
    /**
     * Choose, which studentselectedcourse to update.
     */
    where: studentselectedcourseWhereUniqueInput
  }

  /**
   * studentselectedcourse updateMany
   */
  export type studentselectedcourseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update studentselectedcourses.
     */
    data: XOR<studentselectedcourseUpdateManyMutationInput, studentselectedcourseUncheckedUpdateManyInput>
    /**
     * Filter which studentselectedcourses to update
     */
    where?: studentselectedcourseWhereInput
    /**
     * Limit how many studentselectedcourses to update.
     */
    limit?: number
  }

  /**
   * studentselectedcourse upsert
   */
  export type studentselectedcourseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * The filter to search for the studentselectedcourse to update in case it exists.
     */
    where: studentselectedcourseWhereUniqueInput
    /**
     * In case the studentselectedcourse found by the `where` argument doesn't exist, create a new studentselectedcourse with this data.
     */
    create: XOR<studentselectedcourseCreateInput, studentselectedcourseUncheckedCreateInput>
    /**
     * In case the studentselectedcourse was found with the provided `where` argument, update it with this data.
     */
    update: XOR<studentselectedcourseUpdateInput, studentselectedcourseUncheckedUpdateInput>
  }

  /**
   * studentselectedcourse delete
   */
  export type studentselectedcourseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
    /**
     * Filter which studentselectedcourse to delete.
     */
    where: studentselectedcourseWhereUniqueInput
  }

  /**
   * studentselectedcourse deleteMany
   */
  export type studentselectedcourseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which studentselectedcourses to delete
     */
    where?: studentselectedcourseWhereInput
    /**
     * Limit how many studentselectedcourses to delete.
     */
    limit?: number
  }

  /**
   * studentselectedcourse without action
   */
  export type studentselectedcourseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the studentselectedcourse
     */
    select?: studentselectedcourseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the studentselectedcourse
     */
    omit?: studentselectedcourseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: studentselectedcourseInclude<ExtArgs> | null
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


  export const AdminaccountScalarFieldEnum: {
    id: 'id',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt'
  };

  export type AdminaccountScalarFieldEnum = (typeof AdminaccountScalarFieldEnum)[keyof typeof AdminaccountScalarFieldEnum]


  export const StudentaccountScalarFieldEnum: {
    id: 'id',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt'
  };

  export type StudentaccountScalarFieldEnum = (typeof StudentaccountScalarFieldEnum)[keyof typeof StudentaccountScalarFieldEnum]


  export const StudentpersonalScalarFieldEnum: {
    id: 'id',
    academicStatus: 'academicStatus',
    gpa: 'gpa',
    intellectualScore: 'intellectualScore',
    totalCredits: 'totalCredits',
    retakeStatus: 'retakeStatus'
  };

  export type StudentpersonalScalarFieldEnum = (typeof StudentpersonalScalarFieldEnum)[keyof typeof StudentpersonalScalarFieldEnum]


  export const StudentselectedcourseScalarFieldEnum: {
    id: 'id',
    studentId: 'studentId',
    courseName: 'courseName',
    courseType: 'courseType',
    courseCategory: 'courseCategory',
    credits: 'credits'
  };

  export type StudentselectedcourseScalarFieldEnum = (typeof StudentselectedcourseScalarFieldEnum)[keyof typeof StudentselectedcourseScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const adminaccountOrderByRelevanceFieldEnum: {
    id: 'id',
    password: 'password',
    role: 'role'
  };

  export type adminaccountOrderByRelevanceFieldEnum = (typeof adminaccountOrderByRelevanceFieldEnum)[keyof typeof adminaccountOrderByRelevanceFieldEnum]


  export const studentaccountOrderByRelevanceFieldEnum: {
    id: 'id',
    password: 'password',
    role: 'role'
  };

  export type studentaccountOrderByRelevanceFieldEnum = (typeof studentaccountOrderByRelevanceFieldEnum)[keyof typeof studentaccountOrderByRelevanceFieldEnum]


  export const studentpersonalOrderByRelevanceFieldEnum: {
    id: 'id',
    academicStatus: 'academicStatus',
    retakeStatus: 'retakeStatus'
  };

  export type studentpersonalOrderByRelevanceFieldEnum = (typeof studentpersonalOrderByRelevanceFieldEnum)[keyof typeof studentpersonalOrderByRelevanceFieldEnum]


  export const studentselectedcourseOrderByRelevanceFieldEnum: {
    studentId: 'studentId',
    courseName: 'courseName',
    courseType: 'courseType',
    courseCategory: 'courseCategory'
  };

  export type studentselectedcourseOrderByRelevanceFieldEnum = (typeof studentselectedcourseOrderByRelevanceFieldEnum)[keyof typeof studentselectedcourseOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    
  /**
   * Deep Input Types
   */


  export type adminaccountWhereInput = {
    AND?: adminaccountWhereInput | adminaccountWhereInput[]
    OR?: adminaccountWhereInput[]
    NOT?: adminaccountWhereInput | adminaccountWhereInput[]
    id?: StringFilter<"adminaccount"> | string
    password?: StringFilter<"adminaccount"> | string
    role?: StringFilter<"adminaccount"> | string
    createdAt?: DateTimeFilter<"adminaccount"> | Date | string
  }

  export type adminaccountOrderByWithRelationInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _relevance?: adminaccountOrderByRelevanceInput
  }

  export type adminaccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: adminaccountWhereInput | adminaccountWhereInput[]
    OR?: adminaccountWhereInput[]
    NOT?: adminaccountWhereInput | adminaccountWhereInput[]
    password?: StringFilter<"adminaccount"> | string
    role?: StringFilter<"adminaccount"> | string
    createdAt?: DateTimeFilter<"adminaccount"> | Date | string
  }, "id">

  export type adminaccountOrderByWithAggregationInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _count?: adminaccountCountOrderByAggregateInput
    _max?: adminaccountMaxOrderByAggregateInput
    _min?: adminaccountMinOrderByAggregateInput
  }

  export type adminaccountScalarWhereWithAggregatesInput = {
    AND?: adminaccountScalarWhereWithAggregatesInput | adminaccountScalarWhereWithAggregatesInput[]
    OR?: adminaccountScalarWhereWithAggregatesInput[]
    NOT?: adminaccountScalarWhereWithAggregatesInput | adminaccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"adminaccount"> | string
    password?: StringWithAggregatesFilter<"adminaccount"> | string
    role?: StringWithAggregatesFilter<"adminaccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"adminaccount"> | Date | string
  }

  export type studentaccountWhereInput = {
    AND?: studentaccountWhereInput | studentaccountWhereInput[]
    OR?: studentaccountWhereInput[]
    NOT?: studentaccountWhereInput | studentaccountWhereInput[]
    id?: StringFilter<"studentaccount"> | string
    password?: StringFilter<"studentaccount"> | string
    role?: StringFilter<"studentaccount"> | string
    createdAt?: DateTimeFilter<"studentaccount"> | Date | string
    studentpersonal?: XOR<StudentpersonalNullableScalarRelationFilter, studentpersonalWhereInput> | null
  }

  export type studentaccountOrderByWithRelationInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    studentpersonal?: studentpersonalOrderByWithRelationInput
    _relevance?: studentaccountOrderByRelevanceInput
  }

  export type studentaccountWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: studentaccountWhereInput | studentaccountWhereInput[]
    OR?: studentaccountWhereInput[]
    NOT?: studentaccountWhereInput | studentaccountWhereInput[]
    password?: StringFilter<"studentaccount"> | string
    role?: StringFilter<"studentaccount"> | string
    createdAt?: DateTimeFilter<"studentaccount"> | Date | string
    studentpersonal?: XOR<StudentpersonalNullableScalarRelationFilter, studentpersonalWhereInput> | null
  }, "id">

  export type studentaccountOrderByWithAggregationInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    _count?: studentaccountCountOrderByAggregateInput
    _max?: studentaccountMaxOrderByAggregateInput
    _min?: studentaccountMinOrderByAggregateInput
  }

  export type studentaccountScalarWhereWithAggregatesInput = {
    AND?: studentaccountScalarWhereWithAggregatesInput | studentaccountScalarWhereWithAggregatesInput[]
    OR?: studentaccountScalarWhereWithAggregatesInput[]
    NOT?: studentaccountScalarWhereWithAggregatesInput | studentaccountScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"studentaccount"> | string
    password?: StringWithAggregatesFilter<"studentaccount"> | string
    role?: StringWithAggregatesFilter<"studentaccount"> | string
    createdAt?: DateTimeWithAggregatesFilter<"studentaccount"> | Date | string
  }

  export type studentpersonalWhereInput = {
    AND?: studentpersonalWhereInput | studentpersonalWhereInput[]
    OR?: studentpersonalWhereInput[]
    NOT?: studentpersonalWhereInput | studentpersonalWhereInput[]
    id?: StringFilter<"studentpersonal"> | string
    academicStatus?: StringFilter<"studentpersonal"> | string
    gpa?: FloatFilter<"studentpersonal"> | number
    intellectualScore?: FloatFilter<"studentpersonal"> | number
    totalCredits?: IntFilter<"studentpersonal"> | number
    retakeStatus?: StringFilter<"studentpersonal"> | string
    studentaccount?: XOR<StudentaccountScalarRelationFilter, studentaccountWhereInput>
    studentselectedcourse?: StudentselectedcourseListRelationFilter
  }

  export type studentpersonalOrderByWithRelationInput = {
    id?: SortOrder
    academicStatus?: SortOrder
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
    retakeStatus?: SortOrder
    studentaccount?: studentaccountOrderByWithRelationInput
    studentselectedcourse?: studentselectedcourseOrderByRelationAggregateInput
    _relevance?: studentpersonalOrderByRelevanceInput
  }

  export type studentpersonalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: studentpersonalWhereInput | studentpersonalWhereInput[]
    OR?: studentpersonalWhereInput[]
    NOT?: studentpersonalWhereInput | studentpersonalWhereInput[]
    academicStatus?: StringFilter<"studentpersonal"> | string
    gpa?: FloatFilter<"studentpersonal"> | number
    intellectualScore?: FloatFilter<"studentpersonal"> | number
    totalCredits?: IntFilter<"studentpersonal"> | number
    retakeStatus?: StringFilter<"studentpersonal"> | string
    studentaccount?: XOR<StudentaccountScalarRelationFilter, studentaccountWhereInput>
    studentselectedcourse?: StudentselectedcourseListRelationFilter
  }, "id">

  export type studentpersonalOrderByWithAggregationInput = {
    id?: SortOrder
    academicStatus?: SortOrder
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
    retakeStatus?: SortOrder
    _count?: studentpersonalCountOrderByAggregateInput
    _avg?: studentpersonalAvgOrderByAggregateInput
    _max?: studentpersonalMaxOrderByAggregateInput
    _min?: studentpersonalMinOrderByAggregateInput
    _sum?: studentpersonalSumOrderByAggregateInput
  }

  export type studentpersonalScalarWhereWithAggregatesInput = {
    AND?: studentpersonalScalarWhereWithAggregatesInput | studentpersonalScalarWhereWithAggregatesInput[]
    OR?: studentpersonalScalarWhereWithAggregatesInput[]
    NOT?: studentpersonalScalarWhereWithAggregatesInput | studentpersonalScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"studentpersonal"> | string
    academicStatus?: StringWithAggregatesFilter<"studentpersonal"> | string
    gpa?: FloatWithAggregatesFilter<"studentpersonal"> | number
    intellectualScore?: FloatWithAggregatesFilter<"studentpersonal"> | number
    totalCredits?: IntWithAggregatesFilter<"studentpersonal"> | number
    retakeStatus?: StringWithAggregatesFilter<"studentpersonal"> | string
  }

  export type studentselectedcourseWhereInput = {
    AND?: studentselectedcourseWhereInput | studentselectedcourseWhereInput[]
    OR?: studentselectedcourseWhereInput[]
    NOT?: studentselectedcourseWhereInput | studentselectedcourseWhereInput[]
    id?: IntFilter<"studentselectedcourse"> | number
    studentId?: StringFilter<"studentselectedcourse"> | string
    courseName?: StringFilter<"studentselectedcourse"> | string
    courseType?: StringFilter<"studentselectedcourse"> | string
    courseCategory?: StringFilter<"studentselectedcourse"> | string
    credits?: IntFilter<"studentselectedcourse"> | number
    studentpersonal?: XOR<StudentpersonalScalarRelationFilter, studentpersonalWhereInput>
  }

  export type studentselectedcourseOrderByWithRelationInput = {
    id?: SortOrder
    studentId?: SortOrder
    courseName?: SortOrder
    courseType?: SortOrder
    courseCategory?: SortOrder
    credits?: SortOrder
    studentpersonal?: studentpersonalOrderByWithRelationInput
    _relevance?: studentselectedcourseOrderByRelevanceInput
  }

  export type studentselectedcourseWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: studentselectedcourseWhereInput | studentselectedcourseWhereInput[]
    OR?: studentselectedcourseWhereInput[]
    NOT?: studentselectedcourseWhereInput | studentselectedcourseWhereInput[]
    studentId?: StringFilter<"studentselectedcourse"> | string
    courseName?: StringFilter<"studentselectedcourse"> | string
    courseType?: StringFilter<"studentselectedcourse"> | string
    courseCategory?: StringFilter<"studentselectedcourse"> | string
    credits?: IntFilter<"studentselectedcourse"> | number
    studentpersonal?: XOR<StudentpersonalScalarRelationFilter, studentpersonalWhereInput>
  }, "id">

  export type studentselectedcourseOrderByWithAggregationInput = {
    id?: SortOrder
    studentId?: SortOrder
    courseName?: SortOrder
    courseType?: SortOrder
    courseCategory?: SortOrder
    credits?: SortOrder
    _count?: studentselectedcourseCountOrderByAggregateInput
    _avg?: studentselectedcourseAvgOrderByAggregateInput
    _max?: studentselectedcourseMaxOrderByAggregateInput
    _min?: studentselectedcourseMinOrderByAggregateInput
    _sum?: studentselectedcourseSumOrderByAggregateInput
  }

  export type studentselectedcourseScalarWhereWithAggregatesInput = {
    AND?: studentselectedcourseScalarWhereWithAggregatesInput | studentselectedcourseScalarWhereWithAggregatesInput[]
    OR?: studentselectedcourseScalarWhereWithAggregatesInput[]
    NOT?: studentselectedcourseScalarWhereWithAggregatesInput | studentselectedcourseScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"studentselectedcourse"> | number
    studentId?: StringWithAggregatesFilter<"studentselectedcourse"> | string
    courseName?: StringWithAggregatesFilter<"studentselectedcourse"> | string
    courseType?: StringWithAggregatesFilter<"studentselectedcourse"> | string
    courseCategory?: StringWithAggregatesFilter<"studentselectedcourse"> | string
    credits?: IntWithAggregatesFilter<"studentselectedcourse"> | number
  }

  export type adminaccountCreateInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
  }

  export type adminaccountUncheckedCreateInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
  }

  export type adminaccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type adminaccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type adminaccountCreateManyInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
  }

  export type adminaccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type adminaccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type studentaccountCreateInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
    studentpersonal?: studentpersonalCreateNestedOneWithoutStudentaccountInput
  }

  export type studentaccountUncheckedCreateInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
    studentpersonal?: studentpersonalUncheckedCreateNestedOneWithoutStudentaccountInput
  }

  export type studentaccountUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentpersonal?: studentpersonalUpdateOneWithoutStudentaccountNestedInput
  }

  export type studentaccountUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    studentpersonal?: studentpersonalUncheckedUpdateOneWithoutStudentaccountNestedInput
  }

  export type studentaccountCreateManyInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
  }

  export type studentaccountUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type studentaccountUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type studentpersonalCreateInput = {
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
    studentaccount: studentaccountCreateNestedOneWithoutStudentpersonalInput
    studentselectedcourse?: studentselectedcourseCreateNestedManyWithoutStudentpersonalInput
  }

  export type studentpersonalUncheckedCreateInput = {
    id: string
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
    studentselectedcourse?: studentselectedcourseUncheckedCreateNestedManyWithoutStudentpersonalInput
  }

  export type studentpersonalUpdateInput = {
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
    studentaccount?: studentaccountUpdateOneRequiredWithoutStudentpersonalNestedInput
    studentselectedcourse?: studentselectedcourseUpdateManyWithoutStudentpersonalNestedInput
  }

  export type studentpersonalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
    studentselectedcourse?: studentselectedcourseUncheckedUpdateManyWithoutStudentpersonalNestedInput
  }

  export type studentpersonalCreateManyInput = {
    id: string
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
  }

  export type studentpersonalUpdateManyMutationInput = {
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
  }

  export type studentpersonalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
  }

  export type studentselectedcourseCreateInput = {
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
    studentpersonal: studentpersonalCreateNestedOneWithoutStudentselectedcourseInput
  }

  export type studentselectedcourseUncheckedCreateInput = {
    id?: number
    studentId: string
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
  }

  export type studentselectedcourseUpdateInput = {
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
    studentpersonal?: studentpersonalUpdateOneRequiredWithoutStudentselectedcourseNestedInput
  }

  export type studentselectedcourseUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: StringFieldUpdateOperationsInput | string
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type studentselectedcourseCreateManyInput = {
    id?: number
    studentId: string
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
  }

  export type studentselectedcourseUpdateManyMutationInput = {
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type studentselectedcourseUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: StringFieldUpdateOperationsInput | string
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type adminaccountOrderByRelevanceInput = {
    fields: adminaccountOrderByRelevanceFieldEnum | adminaccountOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type adminaccountCountOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type adminaccountMaxOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type adminaccountMinOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StudentpersonalNullableScalarRelationFilter = {
    is?: studentpersonalWhereInput | null
    isNot?: studentpersonalWhereInput | null
  }

  export type studentaccountOrderByRelevanceInput = {
    fields: studentaccountOrderByRelevanceFieldEnum | studentaccountOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type studentaccountCountOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type studentaccountMaxOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type studentaccountMinOrderByAggregateInput = {
    id?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StudentaccountScalarRelationFilter = {
    is?: studentaccountWhereInput
    isNot?: studentaccountWhereInput
  }

  export type StudentselectedcourseListRelationFilter = {
    every?: studentselectedcourseWhereInput
    some?: studentselectedcourseWhereInput
    none?: studentselectedcourseWhereInput
  }

  export type studentselectedcourseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type studentpersonalOrderByRelevanceInput = {
    fields: studentpersonalOrderByRelevanceFieldEnum | studentpersonalOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type studentpersonalCountOrderByAggregateInput = {
    id?: SortOrder
    academicStatus?: SortOrder
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
    retakeStatus?: SortOrder
  }

  export type studentpersonalAvgOrderByAggregateInput = {
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
  }

  export type studentpersonalMaxOrderByAggregateInput = {
    id?: SortOrder
    academicStatus?: SortOrder
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
    retakeStatus?: SortOrder
  }

  export type studentpersonalMinOrderByAggregateInput = {
    id?: SortOrder
    academicStatus?: SortOrder
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
    retakeStatus?: SortOrder
  }

  export type studentpersonalSumOrderByAggregateInput = {
    gpa?: SortOrder
    intellectualScore?: SortOrder
    totalCredits?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type StudentpersonalScalarRelationFilter = {
    is?: studentpersonalWhereInput
    isNot?: studentpersonalWhereInput
  }

  export type studentselectedcourseOrderByRelevanceInput = {
    fields: studentselectedcourseOrderByRelevanceFieldEnum | studentselectedcourseOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type studentselectedcourseCountOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    courseName?: SortOrder
    courseType?: SortOrder
    courseCategory?: SortOrder
    credits?: SortOrder
  }

  export type studentselectedcourseAvgOrderByAggregateInput = {
    id?: SortOrder
    credits?: SortOrder
  }

  export type studentselectedcourseMaxOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    courseName?: SortOrder
    courseType?: SortOrder
    courseCategory?: SortOrder
    credits?: SortOrder
  }

  export type studentselectedcourseMinOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    courseName?: SortOrder
    courseType?: SortOrder
    courseCategory?: SortOrder
    credits?: SortOrder
  }

  export type studentselectedcourseSumOrderByAggregateInput = {
    id?: SortOrder
    credits?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type studentpersonalCreateNestedOneWithoutStudentaccountInput = {
    create?: XOR<studentpersonalCreateWithoutStudentaccountInput, studentpersonalUncheckedCreateWithoutStudentaccountInput>
    connectOrCreate?: studentpersonalCreateOrConnectWithoutStudentaccountInput
    connect?: studentpersonalWhereUniqueInput
  }

  export type studentpersonalUncheckedCreateNestedOneWithoutStudentaccountInput = {
    create?: XOR<studentpersonalCreateWithoutStudentaccountInput, studentpersonalUncheckedCreateWithoutStudentaccountInput>
    connectOrCreate?: studentpersonalCreateOrConnectWithoutStudentaccountInput
    connect?: studentpersonalWhereUniqueInput
  }

  export type studentpersonalUpdateOneWithoutStudentaccountNestedInput = {
    create?: XOR<studentpersonalCreateWithoutStudentaccountInput, studentpersonalUncheckedCreateWithoutStudentaccountInput>
    connectOrCreate?: studentpersonalCreateOrConnectWithoutStudentaccountInput
    upsert?: studentpersonalUpsertWithoutStudentaccountInput
    disconnect?: studentpersonalWhereInput | boolean
    delete?: studentpersonalWhereInput | boolean
    connect?: studentpersonalWhereUniqueInput
    update?: XOR<XOR<studentpersonalUpdateToOneWithWhereWithoutStudentaccountInput, studentpersonalUpdateWithoutStudentaccountInput>, studentpersonalUncheckedUpdateWithoutStudentaccountInput>
  }

  export type studentpersonalUncheckedUpdateOneWithoutStudentaccountNestedInput = {
    create?: XOR<studentpersonalCreateWithoutStudentaccountInput, studentpersonalUncheckedCreateWithoutStudentaccountInput>
    connectOrCreate?: studentpersonalCreateOrConnectWithoutStudentaccountInput
    upsert?: studentpersonalUpsertWithoutStudentaccountInput
    disconnect?: studentpersonalWhereInput | boolean
    delete?: studentpersonalWhereInput | boolean
    connect?: studentpersonalWhereUniqueInput
    update?: XOR<XOR<studentpersonalUpdateToOneWithWhereWithoutStudentaccountInput, studentpersonalUpdateWithoutStudentaccountInput>, studentpersonalUncheckedUpdateWithoutStudentaccountInput>
  }

  export type studentaccountCreateNestedOneWithoutStudentpersonalInput = {
    create?: XOR<studentaccountCreateWithoutStudentpersonalInput, studentaccountUncheckedCreateWithoutStudentpersonalInput>
    connectOrCreate?: studentaccountCreateOrConnectWithoutStudentpersonalInput
    connect?: studentaccountWhereUniqueInput
  }

  export type studentselectedcourseCreateNestedManyWithoutStudentpersonalInput = {
    create?: XOR<studentselectedcourseCreateWithoutStudentpersonalInput, studentselectedcourseUncheckedCreateWithoutStudentpersonalInput> | studentselectedcourseCreateWithoutStudentpersonalInput[] | studentselectedcourseUncheckedCreateWithoutStudentpersonalInput[]
    connectOrCreate?: studentselectedcourseCreateOrConnectWithoutStudentpersonalInput | studentselectedcourseCreateOrConnectWithoutStudentpersonalInput[]
    createMany?: studentselectedcourseCreateManyStudentpersonalInputEnvelope
    connect?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
  }

  export type studentselectedcourseUncheckedCreateNestedManyWithoutStudentpersonalInput = {
    create?: XOR<studentselectedcourseCreateWithoutStudentpersonalInput, studentselectedcourseUncheckedCreateWithoutStudentpersonalInput> | studentselectedcourseCreateWithoutStudentpersonalInput[] | studentselectedcourseUncheckedCreateWithoutStudentpersonalInput[]
    connectOrCreate?: studentselectedcourseCreateOrConnectWithoutStudentpersonalInput | studentselectedcourseCreateOrConnectWithoutStudentpersonalInput[]
    createMany?: studentselectedcourseCreateManyStudentpersonalInputEnvelope
    connect?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type studentaccountUpdateOneRequiredWithoutStudentpersonalNestedInput = {
    create?: XOR<studentaccountCreateWithoutStudentpersonalInput, studentaccountUncheckedCreateWithoutStudentpersonalInput>
    connectOrCreate?: studentaccountCreateOrConnectWithoutStudentpersonalInput
    upsert?: studentaccountUpsertWithoutStudentpersonalInput
    connect?: studentaccountWhereUniqueInput
    update?: XOR<XOR<studentaccountUpdateToOneWithWhereWithoutStudentpersonalInput, studentaccountUpdateWithoutStudentpersonalInput>, studentaccountUncheckedUpdateWithoutStudentpersonalInput>
  }

  export type studentselectedcourseUpdateManyWithoutStudentpersonalNestedInput = {
    create?: XOR<studentselectedcourseCreateWithoutStudentpersonalInput, studentselectedcourseUncheckedCreateWithoutStudentpersonalInput> | studentselectedcourseCreateWithoutStudentpersonalInput[] | studentselectedcourseUncheckedCreateWithoutStudentpersonalInput[]
    connectOrCreate?: studentselectedcourseCreateOrConnectWithoutStudentpersonalInput | studentselectedcourseCreateOrConnectWithoutStudentpersonalInput[]
    upsert?: studentselectedcourseUpsertWithWhereUniqueWithoutStudentpersonalInput | studentselectedcourseUpsertWithWhereUniqueWithoutStudentpersonalInput[]
    createMany?: studentselectedcourseCreateManyStudentpersonalInputEnvelope
    set?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    disconnect?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    delete?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    connect?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    update?: studentselectedcourseUpdateWithWhereUniqueWithoutStudentpersonalInput | studentselectedcourseUpdateWithWhereUniqueWithoutStudentpersonalInput[]
    updateMany?: studentselectedcourseUpdateManyWithWhereWithoutStudentpersonalInput | studentselectedcourseUpdateManyWithWhereWithoutStudentpersonalInput[]
    deleteMany?: studentselectedcourseScalarWhereInput | studentselectedcourseScalarWhereInput[]
  }

  export type studentselectedcourseUncheckedUpdateManyWithoutStudentpersonalNestedInput = {
    create?: XOR<studentselectedcourseCreateWithoutStudentpersonalInput, studentselectedcourseUncheckedCreateWithoutStudentpersonalInput> | studentselectedcourseCreateWithoutStudentpersonalInput[] | studentselectedcourseUncheckedCreateWithoutStudentpersonalInput[]
    connectOrCreate?: studentselectedcourseCreateOrConnectWithoutStudentpersonalInput | studentselectedcourseCreateOrConnectWithoutStudentpersonalInput[]
    upsert?: studentselectedcourseUpsertWithWhereUniqueWithoutStudentpersonalInput | studentselectedcourseUpsertWithWhereUniqueWithoutStudentpersonalInput[]
    createMany?: studentselectedcourseCreateManyStudentpersonalInputEnvelope
    set?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    disconnect?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    delete?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    connect?: studentselectedcourseWhereUniqueInput | studentselectedcourseWhereUniqueInput[]
    update?: studentselectedcourseUpdateWithWhereUniqueWithoutStudentpersonalInput | studentselectedcourseUpdateWithWhereUniqueWithoutStudentpersonalInput[]
    updateMany?: studentselectedcourseUpdateManyWithWhereWithoutStudentpersonalInput | studentselectedcourseUpdateManyWithWhereWithoutStudentpersonalInput[]
    deleteMany?: studentselectedcourseScalarWhereInput | studentselectedcourseScalarWhereInput[]
  }

  export type studentpersonalCreateNestedOneWithoutStudentselectedcourseInput = {
    create?: XOR<studentpersonalCreateWithoutStudentselectedcourseInput, studentpersonalUncheckedCreateWithoutStudentselectedcourseInput>
    connectOrCreate?: studentpersonalCreateOrConnectWithoutStudentselectedcourseInput
    connect?: studentpersonalWhereUniqueInput
  }

  export type studentpersonalUpdateOneRequiredWithoutStudentselectedcourseNestedInput = {
    create?: XOR<studentpersonalCreateWithoutStudentselectedcourseInput, studentpersonalUncheckedCreateWithoutStudentselectedcourseInput>
    connectOrCreate?: studentpersonalCreateOrConnectWithoutStudentselectedcourseInput
    upsert?: studentpersonalUpsertWithoutStudentselectedcourseInput
    connect?: studentpersonalWhereUniqueInput
    update?: XOR<XOR<studentpersonalUpdateToOneWithWhereWithoutStudentselectedcourseInput, studentpersonalUpdateWithoutStudentselectedcourseInput>, studentpersonalUncheckedUpdateWithoutStudentselectedcourseInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type studentpersonalCreateWithoutStudentaccountInput = {
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
    studentselectedcourse?: studentselectedcourseCreateNestedManyWithoutStudentpersonalInput
  }

  export type studentpersonalUncheckedCreateWithoutStudentaccountInput = {
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
    studentselectedcourse?: studentselectedcourseUncheckedCreateNestedManyWithoutStudentpersonalInput
  }

  export type studentpersonalCreateOrConnectWithoutStudentaccountInput = {
    where: studentpersonalWhereUniqueInput
    create: XOR<studentpersonalCreateWithoutStudentaccountInput, studentpersonalUncheckedCreateWithoutStudentaccountInput>
  }

  export type studentpersonalUpsertWithoutStudentaccountInput = {
    update: XOR<studentpersonalUpdateWithoutStudentaccountInput, studentpersonalUncheckedUpdateWithoutStudentaccountInput>
    create: XOR<studentpersonalCreateWithoutStudentaccountInput, studentpersonalUncheckedCreateWithoutStudentaccountInput>
    where?: studentpersonalWhereInput
  }

  export type studentpersonalUpdateToOneWithWhereWithoutStudentaccountInput = {
    where?: studentpersonalWhereInput
    data: XOR<studentpersonalUpdateWithoutStudentaccountInput, studentpersonalUncheckedUpdateWithoutStudentaccountInput>
  }

  export type studentpersonalUpdateWithoutStudentaccountInput = {
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
    studentselectedcourse?: studentselectedcourseUpdateManyWithoutStudentpersonalNestedInput
  }

  export type studentpersonalUncheckedUpdateWithoutStudentaccountInput = {
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
    studentselectedcourse?: studentselectedcourseUncheckedUpdateManyWithoutStudentpersonalNestedInput
  }

  export type studentaccountCreateWithoutStudentpersonalInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
  }

  export type studentaccountUncheckedCreateWithoutStudentpersonalInput = {
    id: string
    password: string
    role?: string
    createdAt?: Date | string
  }

  export type studentaccountCreateOrConnectWithoutStudentpersonalInput = {
    where: studentaccountWhereUniqueInput
    create: XOR<studentaccountCreateWithoutStudentpersonalInput, studentaccountUncheckedCreateWithoutStudentpersonalInput>
  }

  export type studentselectedcourseCreateWithoutStudentpersonalInput = {
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
  }

  export type studentselectedcourseUncheckedCreateWithoutStudentpersonalInput = {
    id?: number
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
  }

  export type studentselectedcourseCreateOrConnectWithoutStudentpersonalInput = {
    where: studentselectedcourseWhereUniqueInput
    create: XOR<studentselectedcourseCreateWithoutStudentpersonalInput, studentselectedcourseUncheckedCreateWithoutStudentpersonalInput>
  }

  export type studentselectedcourseCreateManyStudentpersonalInputEnvelope = {
    data: studentselectedcourseCreateManyStudentpersonalInput | studentselectedcourseCreateManyStudentpersonalInput[]
    skipDuplicates?: boolean
  }

  export type studentaccountUpsertWithoutStudentpersonalInput = {
    update: XOR<studentaccountUpdateWithoutStudentpersonalInput, studentaccountUncheckedUpdateWithoutStudentpersonalInput>
    create: XOR<studentaccountCreateWithoutStudentpersonalInput, studentaccountUncheckedCreateWithoutStudentpersonalInput>
    where?: studentaccountWhereInput
  }

  export type studentaccountUpdateToOneWithWhereWithoutStudentpersonalInput = {
    where?: studentaccountWhereInput
    data: XOR<studentaccountUpdateWithoutStudentpersonalInput, studentaccountUncheckedUpdateWithoutStudentpersonalInput>
  }

  export type studentaccountUpdateWithoutStudentpersonalInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type studentaccountUncheckedUpdateWithoutStudentpersonalInput = {
    id?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type studentselectedcourseUpsertWithWhereUniqueWithoutStudentpersonalInput = {
    where: studentselectedcourseWhereUniqueInput
    update: XOR<studentselectedcourseUpdateWithoutStudentpersonalInput, studentselectedcourseUncheckedUpdateWithoutStudentpersonalInput>
    create: XOR<studentselectedcourseCreateWithoutStudentpersonalInput, studentselectedcourseUncheckedCreateWithoutStudentpersonalInput>
  }

  export type studentselectedcourseUpdateWithWhereUniqueWithoutStudentpersonalInput = {
    where: studentselectedcourseWhereUniqueInput
    data: XOR<studentselectedcourseUpdateWithoutStudentpersonalInput, studentselectedcourseUncheckedUpdateWithoutStudentpersonalInput>
  }

  export type studentselectedcourseUpdateManyWithWhereWithoutStudentpersonalInput = {
    where: studentselectedcourseScalarWhereInput
    data: XOR<studentselectedcourseUpdateManyMutationInput, studentselectedcourseUncheckedUpdateManyWithoutStudentpersonalInput>
  }

  export type studentselectedcourseScalarWhereInput = {
    AND?: studentselectedcourseScalarWhereInput | studentselectedcourseScalarWhereInput[]
    OR?: studentselectedcourseScalarWhereInput[]
    NOT?: studentselectedcourseScalarWhereInput | studentselectedcourseScalarWhereInput[]
    id?: IntFilter<"studentselectedcourse"> | number
    studentId?: StringFilter<"studentselectedcourse"> | string
    courseName?: StringFilter<"studentselectedcourse"> | string
    courseType?: StringFilter<"studentselectedcourse"> | string
    courseCategory?: StringFilter<"studentselectedcourse"> | string
    credits?: IntFilter<"studentselectedcourse"> | number
  }

  export type studentpersonalCreateWithoutStudentselectedcourseInput = {
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
    studentaccount: studentaccountCreateNestedOneWithoutStudentpersonalInput
  }

  export type studentpersonalUncheckedCreateWithoutStudentselectedcourseInput = {
    id: string
    academicStatus: string
    gpa: number
    intellectualScore: number
    totalCredits: number
    retakeStatus: string
  }

  export type studentpersonalCreateOrConnectWithoutStudentselectedcourseInput = {
    where: studentpersonalWhereUniqueInput
    create: XOR<studentpersonalCreateWithoutStudentselectedcourseInput, studentpersonalUncheckedCreateWithoutStudentselectedcourseInput>
  }

  export type studentpersonalUpsertWithoutStudentselectedcourseInput = {
    update: XOR<studentpersonalUpdateWithoutStudentselectedcourseInput, studentpersonalUncheckedUpdateWithoutStudentselectedcourseInput>
    create: XOR<studentpersonalCreateWithoutStudentselectedcourseInput, studentpersonalUncheckedCreateWithoutStudentselectedcourseInput>
    where?: studentpersonalWhereInput
  }

  export type studentpersonalUpdateToOneWithWhereWithoutStudentselectedcourseInput = {
    where?: studentpersonalWhereInput
    data: XOR<studentpersonalUpdateWithoutStudentselectedcourseInput, studentpersonalUncheckedUpdateWithoutStudentselectedcourseInput>
  }

  export type studentpersonalUpdateWithoutStudentselectedcourseInput = {
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
    studentaccount?: studentaccountUpdateOneRequiredWithoutStudentpersonalNestedInput
  }

  export type studentpersonalUncheckedUpdateWithoutStudentselectedcourseInput = {
    id?: StringFieldUpdateOperationsInput | string
    academicStatus?: StringFieldUpdateOperationsInput | string
    gpa?: FloatFieldUpdateOperationsInput | number
    intellectualScore?: FloatFieldUpdateOperationsInput | number
    totalCredits?: IntFieldUpdateOperationsInput | number
    retakeStatus?: StringFieldUpdateOperationsInput | string
  }

  export type studentselectedcourseCreateManyStudentpersonalInput = {
    id?: number
    courseName: string
    courseType: string
    courseCategory: string
    credits: number
  }

  export type studentselectedcourseUpdateWithoutStudentpersonalInput = {
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type studentselectedcourseUncheckedUpdateWithoutStudentpersonalInput = {
    id?: IntFieldUpdateOperationsInput | number
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
  }

  export type studentselectedcourseUncheckedUpdateManyWithoutStudentpersonalInput = {
    id?: IntFieldUpdateOperationsInput | number
    courseName?: StringFieldUpdateOperationsInput | string
    courseType?: StringFieldUpdateOperationsInput | string
    courseCategory?: StringFieldUpdateOperationsInput | string
    credits?: IntFieldUpdateOperationsInput | number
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