/*
Задание 3: Реализуйте memoize для функций

Ограничения:
- Аргументы функции — только строки или числа (для упрощения)
- Кэшируйте результат по аргументам
*/

type argsType = string | number;

function memoize<T extends (...args: argsType[]) => unknown>(fn: T) {
  const memoMap = new Map<string, ReturnType<T>>();
  function memoizedFunc(
    this: ThisParameterType<T>,
    ...args: Parameters<T>
  ): ReturnType<T> {
    const stringArguments: string = JSON.stringify(args);
    if (memoMap.has(stringArguments)) {
      return memoMap.get(stringArguments)!;
    }
    const result = fn.apply(this, args) as ReturnType<T>;
    memoMap.set(stringArguments, result);
    return result;
  }
  return memoizedFunc;
}

const slowAdd = (a: argsType, b: argsType) => {
  return Number(a) + Number(b);
};

const memoAdd = memoize(slowAdd);

console.log(memoAdd(1, 2)); // возвращает 3

memoAdd(1, 2); // из кэша, возвращает 3
