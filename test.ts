// function sayHello(name: string):string{
//     return `Hello ${name}`;
// }

// const uname: string ='손흥민';
// console.log(sayHello(uname));


// let num: number = 10;
// const greet: string = 'Hello TypeScript';
// const isOn: boolean = true;
// const person: object = {name: '손흥민', age: 10};
// const numbers: number []= [1,2,3,4,5,6];
// const bts: string []= ['진','슈가','제이홉'];
// const item: [string,number,boolean]
// =['손흥민',30,true];

// let name: any= '손흥민';
// name = 1;
// let empty: null = null;
// let notAssigned : undefined = undefined;


// function add(num1: number, num2: number): number {
// return num1 + num2;
// }
// const result = add(5, 4);
// const result1 = add('1', '2'); //매개변수의 타입이 불일치
// const result2: string = add(4, 5);//반환타입과 상수타입이 불일치
// const result3: number = add(4);


// function sayHello(name:string):string{
//     return `Hello ${name}`;
// }
// let greeting = sayHello('RM');
// console.log(greeting);

// function sayHi(name:string): void{
//     //반환값 없음
//     console.log(`Hi ${name}`);
// }

// const hi = sayHi('손흥민');
// console.log(hi);

// function sayHello(name: string): string {
// return `Hello ${name}`
// ;
// }
// function greeting(name: string,callback: (name: string) => string)
// : string{return callback(name);}
// const result = greeting('손흥민'
// , sayHello);
// const result1 = greeting('이강인', (name: string) => `Hi ${name}`);
// console.log(result, result1);
// console.log(result1);


// let name ='손흥민'
// let age = 30
// let isOn = true
// const person1 = { name: '손흥민', age: 10 };
// const bts = ['진','슈가','제이홉'];
// console.log(typeof name); // string
// console.log(typeof age); // number
// console.log(typeof isOn); // boolean
// console.log(typeof person1); // object
// console.log(typeof bts); // object

// function sayHello(name: string): string {
// return `Hello ${name}`;
// }
// let greeting = sayHello('RM');
// function sayHello1(name: string) { //string으로 형추론
// return `Hello ${name}`;
// }
// function sayHello2(name: string) { //void로 형추론
// console.log(`Hello ${name}`);
// return;
// }
// function sayHello3(name: string) { //void로 형추론
// console.log(`Hello ${name}`);
// }

// console.log(typeof greeting);

// const result = sayHello2('Hello');
// console.log(result);

// let num: number | string = 10;
// num = 10;
// console.log(typeof num);
// function getAge(age: number | string): string {
// return '저의 나이는 ' + age;
// }
// console.log(getAge(20));
// console.log(getAge('20'));

// let dan: number = 10;
// function gugudan(num:number):void{
//     for(let i=1; i <=9;i++){
//         console.log(`${num} 곱하기 ${i}는 ${num * i}.`)
//     }
// }

// for (let dan = 1; dan <= 10; dan++) {
//   gugudan(dan);
// }

// function getGrade(score: number): string {
//   if (score > 100 || score < 0) {
//     return '잘못된 점수';
//   }

//   if (score >= 90) return 'A';
//   if (score >= 80) return 'B';
//   if (score >= 70) return 'C';
//   if (score >= 60) return 'D';
//   return 'F';
// }

// console.log(`95점: ${getGrade(95)}`);
// console.log(`82점: ${getGrade(82)}`);
// console.log(`74점: ${getGrade(74)}`);
// console.log(`61점: ${getGrade(61)}`);
// console.log(`50점: ${getGrade(50)}`);


// const person ={name: '손흥민',age:20};

// interface Person{
//     name: string;
//     age: number;
// }

// const person1: Person ={name: '손흥민', age:30};
// const person2: Person = {name: '어쩌고', age:30,team: 'LA'};

// console.log(person2);

// interface Movie {
//     title: string;
//     rank: number | string;
// }
// const movie1: Movie ={title: '왕과 사는 남자',rank: '1'};
// console.log(movie1);

// interface Student{
//     name: string;
//     grade: number;
//     major?:string;
// }

// function studentInfo(s:Student){
//     console.log(s.name);
//     console.log(s.grade);
//     console.log(s.major);
// }
// studentInfo({name:'손흥민',grade:1, major:'컴공'});
// const s1: Student = {name: '손흥민', grade:1, major:'컴공'};
// studentInfo(s1);
// const s2: Student= {name:'yetti', grade:1};
// studentInfo(s2);
// studentInfo({name:'dfs',grade:2,team:'dfd'});


// interface Person{
//     name:string;
//     age: number;
// }

// interface Student extends Person{
//     major: string;
// }

// interface Player extends Person{
//     skill: string;
// }

// function description (p: Student|Player){
//     if ('major' in p){
//         const info = `${p.name}, ${p.age},${p.major}`;
//         console.log(info);
//     }
//     if ('skill' in p){
//         const info = `${p.name}, ${p.age},${p.skill}`;
//         console.log(info);
//     }
// }

// const p1: Student = {name: 'yetti', age:20, major: '어쩌구'};
// description(p1);

// function info(p: Student & Player){
//     const result = `${p.name}, ${p.major},${p.skill}`;
//     console.log(result);
// }
// info({ name: '손흥민', age: 30, major: '컴공', skill: '축구' });

// interface Maker{
//     name: string;
//     country: string;
// }

// interface Car{
//     model: string;
//     maker: Maker;
// }

// console.log();



interface Movie{
    title:string;
    url:string;
    image:string;
    authorName: string;
    authorUrl: string;
    createTime:number;
}

interface MovieInfos{
    articleList: Movie[];
   lastPublishTime:number;
    moreList:boolean;
}
