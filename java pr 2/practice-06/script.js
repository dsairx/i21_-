// Завдання 1
{
    console.log('Завдання 1');
    let colors = ['Red', 'Green', 'Blue', 'Yellow', 'White'];
    console.log(colors);
    console.log(colors[0]);
    console.log(colors[2]);
    console.log(colors[colors.length - 1]);
    console.log(colors.length);
}
// Завдання 2
{
    console.log('Завдання 2');
    let numbers = [10, 20, 30, 40, 50];
    numbers[0] = 100;
    numbers[2] = 300;
    console.log(numbers);
}
// Завдання 3
{
    console.log('Завдання 3');
    let fruits = ['Apple', 'Banana', 'Orange'];
    fruits.push('Kiwi');
    console.log([...fruits]);
    fruits.unshift('Mango');
    console.log([...fruits]);
    fruits.pop();
    console.log([...fruits]);
    fruits.shift();
    console.log([...fruits]);
}
// Завдання 4
{
    console.log('Завдання 4');
    let numbers = [5, 10, 15, 20, 25];
    let sum = 0;
    for (let number of numbers) {
        console.log(number);
        sum += number;
    }
    console.log('Сума: ' + sum);
}
// Завдання 5
{
    console.log('Завдання 5');
    let student = {
        name: 'Олег',
        surname: 'Білик',
        age: 17,
        group: 'I-21',
        isStudent: true
    };
    console.log(student);
    console.log(student.name);
    console.log(student.surname);
    console.log(student.age);
    console.log(student.group);
    console.log(student.isStudent);
}
// Завдання 6
{
    console.log('Завдання 6');
    let phone = { brand: 'Apple', model: 'iPhone 15', price: 30000 };
    phone.model = 'iPhone 16';
    phone.price = 35000;
    phone.color = 'Black';
    phone.memory = 256;
    delete phone.price;
    console.log(phone);
}
// Завдання 7
{
    console.log('Завдання 7');
    let products = [
        { name: 'Laptop', price: 25000 },
        { name: 'Phone', price: 15000 },
        { name: 'Monitor', price: 8000 }
    ];
    for (let product of products) {
        console.log(product.name + ' — ' + product.price + ' грн');
    }
}
