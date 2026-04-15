;
const DB = [];
function saveDB(user) {
    const oldDBLength = DB.length;
    DB.push(user);
    console.log(`${user.uname} 저장 완료되었습니다.`);
    return new Promise((resolve, reject) => {
        if (DB.length > oldDBLength) {
            resolve(user);
        }
        else {
            reject(new Error('저장에 실패했습니다.!'));
        }
    });
}
function sendEmail(user) {
    console.log(`${user.email}으로 이메일을 발송했습니다.`);
    return new Promise((resolve) => {
        resolve(user);
    });
}
function getResult(user) {
    return new Promise((resolve) => {
        resolve(`${user.uname}님 등록 성공했습니다.`);
    });
}
function registerByPromise(user) {
    return saveDB(user)
        .then(sendEmail)
        .then(getResult)
        .catch((error) => {
        throw error;
    });
}
const myUser = { uname: '손흥민', email: 'son@naver.com' };
const result = registerByPromise(myUser);
result.then(console.log).catch(console.error);
export {};
