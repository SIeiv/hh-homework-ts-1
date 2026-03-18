/*
Задание 4: Реализуйте typedObject

Цель:
- Создать объект на основе схемы ожидаемых типов
- При присваивании проверять тип и бросать ошибку при несоответствии
*/

"use strict";

type Schema = { [key: string]: string };
type TypedObject = { [key: string]: unknown };

function typedObject(schema: Schema) {
  const handler = {
    set(target: TypedObject, prop: string, value: unknown, receiver: unknown) {
      const valueType: string = schema[prop];
      const receivedType = typeof value;
      if (valueType !== receivedType) {
        throw new Error(
          `Type '${receivedType}' is not assignable to type '${valueType}'`,
        );
      }

      return Reflect.set(target, prop, value, receiver);
    },
  };

  return new Proxy({} as TypedObject, handler);
}

const user = typedObject({
  name: "string",
  age: "number",
});

user.name = "Ivan"; // выполнится
user.age = 20; // выполнится
//user.age = "20";    // должно выбросить ошибку

console.log(user);
