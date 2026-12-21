let arr = [];
arr[0] = '1';
arr[1] = '2';
arr[2] = '3';
console.log(arr);


let w = ['1', '2', '3'];
w[3] = '4';
w[4] = '5';
console.log(w);


let q = [];
q[3] = 'a';
q[8] = 'b';

console.log(q.length);

let e = [];
e.push('1');
e.push('2');
e.push('3');
console.log(e);


let r = [1, 2, 3];
r.push(4);
r.push(5);
console.log(r);

let s = ['a', 'b', 'c'];
let key = 2;
console.log(s[key]);

let arr1 = [1, 2, 3, 4, 5];
let key1 = 1;
let key2 = 2;
let sum = arr1[key1] + arr1[key2];
console.log(sum);


let arr2 = ['a', 'b', 'c', 'd', 'e'];
delete arr2[1];
console.log(arr2.length);

let arr3 = [1, 2, 3, 4, 5];
console.log(arr3[arr3.length - 1]);

console.log(arr3[0] + arr3[1] + arr3[2] + arr3[3] + arr3[4]);

console.log(arr3.length);

console.log(arr3.length);


let day = {
    1:'Понедельник',
    2:'Вторник',
    3:'Среда',
    4:'Четверг',
    5:'Пятница',
    6:'Суббота',
    7:'Воскресенье',
}
console.log(day[1]);
console.log(day[2]);
console.log(day[3]);
console.log(day[4]);
console.log(day[5]);
console.log(day[6]);
console.log(day[7]);


let da = {
    1:'Январь',
    2:'Февраль',
    3:'Март',
    4:'Апрель',
    5:'Май',
    6:'Июнь',
    7:'Июль',
    8:'Август',
    9:'Сентябрь',
    10:'Октябрь',
    11:'Ноябрь',
    12:'Декабрь',
}
console.log(da[1]);
console.log(da[2]);
console.log(da[3]);
console.log(da[4]);
console.log(da[5]);
console.log(da[6]);
console.log(da[7]);
console.log(da[8]);
console.log(da[9]);
console.log(da[10]);
console.log(da[11]);
console.log(da[12]);


let user = {
    name: 'Арсен',
    surname: 'Жанаталап',
    patronymic: 'Асетулы'
};

console.log(user.surname + ' ' + user.name + ' ' + user.patronymic);

let use = {
    year: '2026',
    month: '12',
    day: '21'
};
console.log(use.year + ':' + use.month + ':' + use.day);

let obj = {
    '1a': 1,
    'b2': 2,
    'c-c': 3,
    'd 4': 4,
    'e5': 5,
};
console.log(obj['1a']);
console.log(obj.b2);
console.log(obj['c-c']);
console.log(obj['d 4']);
console.log(obj.e5
);

let bj = {
    x: 1,
    y: 2,
    z: 3
};
console.log(bj['x'] ** 2);
console.log(bj['y'] ** 2);
console.log(bj['z'] ** 2);

let l = {};
l.name = 'Arsen';
l.age = 16;
l.city = 'Kokshetau';
console.log(l);

console.log(l.name);
console.log(l.age);
console.log(l.city);

console.log(l.city);
console.log(l.name);
console.log(l.age);


let o = {x: 1, y: 2, z: 3};
let keys = Object(o);
console.log(keys);

console.log(Object.keys(o).length);

