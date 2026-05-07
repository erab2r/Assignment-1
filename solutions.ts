//Problem 1:

const filterEvenNumbers = (val: number[]): number[] => {
  const rslt: number[] = [];
  for (const num of val) {
    if (num%2 === 0) {
      rslt.push(num);
    }
  }

  return rslt;
};
filterEvenNumbers([1, 2, 3, 4, 5, 6]);

//Problem 2:

function reverseString(val: string): string {
  let reversed = "";
  for (let i = val.length - 1;i>= 0;i--) {
    reversed += val[i];
  }
   return `"${reversed}"`;
}
reverseString("typescript");



// Problem 3:

type StringOrNumber = string | number;

const checkType = (value: StringOrNumber): string => {
  if (typeof value === "string") {
    return '"String"';
  } 
  else  (typeof value === "number") 
    return '"Number"';
};
checkType("Hello"); 
checkType(42); 



//Problem 4:

const getProperty = <T>(obj: T, key: keyof T) => {
 const result = obj[key];
  return typeof result === "string" ? `"${result}"` : result;
};
const user = { id: 1, 
  name: "John Doe", 
  age: 21 
};

getProperty(user, "name");



//Problem 5

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (val: Book) => {
  return {
    ...val,
    isRead: true,
  };
};

const myBook: Book = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

toggleReadStatus(myBook);


//Problem 6:

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age); 
    this.grade = grade;
  }
  getDetails(): string {
    return `"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`;
  }
}
const student = new Student("Alice", 20, "A");
student.getDetails();




//Problem 7:

const getIntersection = (val1: number[], val2: number[]): number[] => {
  const result: number[] = [];

  for (const num of val1) {
    if (val2.includes(num)) {
      result.push(num);
    }
  }
  return result;
};
getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);



