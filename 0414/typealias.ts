// type PersonName=string;
// let name: string ='신호탄';
// let name1:PersonName='국기봉';

// function printAge(num:string|number){
//     console.log(num);
// }
// type Age=string |number;
// function printAge1(num:Age){
//     console.log(num)
// }

class Student{
    public name: string;
    private grade: number;
    constructor(name:string, grade:number){
        this.name=name;
        this.grade=grade;
    }
    public get Grade(): number{
        return this.grade;
    }
    public set Grade(value:number){
        if(value<1 || value>4){
            throw new Error('학년은 1~4 사이여야합니다.');
        }
        this.grade=value;
    }
}

const s1=new Student('Yetti',30);
console.log(s1.Grade);
s1.Grade=30;