const users = {};

for( let i = 1; i <= 3; i++){
    let a = prompt("Введите имя пользователя");
    let b = +prompt("Введите возрост пользователя");
    users['user' +i] = {
        name : a,
        age : b,
    };
    console.log("Пользователь "+i);
    console.log(" Ваше имя "+users['user' +i].name);
    console.log(" Ваш возрост "+users['user' +i].age);
    
    

}
console.log(users);

