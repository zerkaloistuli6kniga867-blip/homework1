// Задание 1. Ловим ошибку

let user = "Айбек";

try {
    console.log(userName);
} catch (error) {
    console.log("Что-то пошло не так");
}

console.log("Привет!");


// Задание 2. Объект Error

try {
    console.log(userName);
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}


// Задание 3. Безопасный калькулятор

const divide = (a, b) => {
    if (b === 0) {
        throw new Error("На ноль делить нельзя!");
    }
    return a / b;
};

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
}


// Задание 4. Проверка возраста

const checkAge = (age) => {
    if (typeof age !== "number") {
        throw new Error("Введите число!");
    }

    if (age < 0) {
        throw new Error("Возраст не может быть отрицательным");
    }

    if (age > 120) {
        throw new Error("Слишком большой возраст");
    }

    console.log("Возраст принят");
};

const ages = [15, -5, 200, "abc"];

for (const age of ages) {
    try {
        checkAge(age);
    } catch (error) {
        console.log(error.message);
    }
}


// Задание 5. Блок finally

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
} finally {
    console.log("Вычисление завершено");
}


// Задание 6. Работа над ошибками

const calc = () => {
    try {
        let result = 10 / 0;
        console.log(result);
    } catch (err) {
        console.log("Ошибgка: " + err.message);
    }
};

calc();


// Ответы на вопросы:

// 1. try нужен для того чтобы выполнять код
// в котором может возникнуть ошибка.

// 2. finally выполняется всегда
// независимо от того, произошла ошибка или нет.

// 3. throw нужен для того чтобы самостоятельно
// создавать и выбрасывать ошибки.