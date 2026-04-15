interface User {
    uname:string;
    email:string;
};

const DB: User[] = [];

function saveDB(user: User):Promise<User> {
    const oldDBLength = DB.length;
    DB.push(user);
    console.log(`${user.uname} 저장 완료되었습니다.`);

    return new Promise<User>((resolve, reject) => {
        if (DB.length > oldDBLength) {
            resolve(user);
        } else {
            reject(new Error('저장에 실패했습니다.!'));
        }
    });
}

function sendEmail(user: User):Promise<User> {
    console.log(`${user.email}으로 이메일을 발송했습니다.`);

    return new Promise<User>((resolve) => {
        resolve(user);
    });
}

function getResult(user: User):Promise<string>{
    return new Promise<string>((resolve) => {
        resolve(`${user.uname}님 등록 성공했습니다.`);
    });
}

function registerByPromise(user: User):Promise<string> {
    return saveDB(user)
        .then(sendEmail)
        .then(getResult)
        .catch((error: Error) => {
            throw error;
        });
}

const myUser: User = { uname: '손흥민', email: 'son@naver.com' };
const result:Promise<string|Error> = registerByPromise(myUser);
result.then(console.log).catch(console.error);