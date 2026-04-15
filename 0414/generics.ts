// function getNumber(value:number):number{
//     return value;
// }
// function getString(value:string):string{
//     return value;
// }
// function getSimple<T>(Value:T):T{
//     return Value;
// }
// const result = getSimple<number>(1);
// console.log(result);
// console.log(typeof result);
// const result1=getSimple<string>('손흥민');
// console.log(result1);console.log(typeof result1);
// const result2=getSimple(true);
// console.log(result2);console.log(typeof result2);


// function getBoolean(bool:boolean){
//     return bool;
// }
// function getArray(arr:string[]){
//     return arr;
// }
// function getObject(obj:{name:string}){
//     return obj;
// }
// function getValue<T>(value:T):T{
//     return value;
// }
// getValue(true);
// getValue<string[]>(['1']);
// getValue({name:'손흥민'});

// interface Box<T,U>{
//     value:T;
//     width:U;
// }
// const numberBox: Box<number>={
//     value:10,
// };
// const stringBox:Box<string>={
//     value:'hello'
// }

// interface ApiResponse<T>{
//     data:T;
//     status:number;
// }
// const res:ApiREsponse<string>={
//     data:'success',
//     status:200,
// };
// interface List<T>{
//     items:T[];
// }

//특정 타입만 허용
// function logValue<T extends string | number>(value: T) {
// console.log(value);
// }
// logValue('hi');
// logValue(10);

//키 제한
function getProperty<T, K extends keyof T>(obj: T, key: K) {
return obj[key];
}
const user = { name: "손흥민"
, age: 30 };
getProperty(user, "name");
getProperty(user, "age");
// getProperty(user, "job"); // 에러 발생