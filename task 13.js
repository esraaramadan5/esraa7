
let users = [];
let userNumber = parseInt(prompt("Enter number of users"));
function User(name, id, balance) {
    this.userName = name;
    this.userId = id;
    this.userBalance = balance;
}
for (let i = 0; i < userNumber; i++) {
    let name = prompt("Enter user name");
    let id;
    while (true) {
        id = prompt("Enter user ID");
        let found = false;
        for (let j = 0; j < users.length; j++) {
            if (Object.values(users[j]).includes(id)) {
                found = true;
                break;
            }
        }
        if (!found) break;
        let tester = prompt("This ID already exists. Do you want to enter another one? (yes/no)").toLowerCase();
        if (tester !== "yes") {
            id = null;
            break;
        }
    }
    if (id !== null) {
        let balance = prompt("Enter user balance");
        users.push(new User(name, id, balance));
    }
}
while (true) {
    let textInPrombet = '';
    users.forEach((user, index) => {
        textInPrombet += `User ${index + 1}:
`;
        for (let key in user) {
            textInPrombet += `${key}: ${user[key]}
`;
        }
        textInPrombet += `
--------
`;
    });
    textInPrombet += `do you want to do any thing 1-delet user with id 2-edit user by id`;
    tester = prompt(textInPrombet);
    if (tester == 1) {
        tester = prompt('enter the id');
        let index = 0;
        for (let i = 0; i < users.length; i++) {
            if (Object.values(users[i]).includes(tester)) {
                index = i;
                break;
            }
        }
        users.splice(index, 1);
    }
    else if (tester == 2) {
        tester = prompt('enter the id');
        let index = 0;
        for (let i = 0; i < users.length; i++) {
            if (Object.values(users[i]).includes(tester)) {
                index = i;
                break;
            }
        }
        tester = prompt('what do you want edit name or balance')
        if (tester == 'name'){
            users[index]['userName'] = prompt('the value is what');
        }
        else if (tester == 'balance') {
        console.log(typeof(tester));
            users[index]['userBalance'] = prompt('the value is what');
        }
    }
    else
        break
}