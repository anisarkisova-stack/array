//1
const students = [
  { name: "Giorgi", grades: [85, 90, 78], active: true },
  { name: "Nino", grades: [95, 92, 88], active: true },
  { name: "Luka", grades: [70, 60, 75], active: false },
  { name: "Ana", grades: [100, 98, 95], active: true }
];

const result = students
  .filter(student => student.active)
  .filter(student => student.grades.every(grade => grade > 80))
  .map(student => ({
    name: student.name,
    average: student.grades.reduce((sum, g) => sum + g, 0) / student.grades.length
  }));

console.log(result);

//2
const products = [
  { name: "Laptop", price: 1500, category: "tech" },
  { name: "Phone", price: 800, category: "tech" },
  { name: "Shoes", price: 120, category: "fashion" },
  { name: "Watch", price: 300, category: "fashion" }
];

products
  .filter(p => p.category === "tech")
  .map(p => ({ ...p, price: p.price * 0.9 }))
  .forEach(p => console.log(`${p.name} costs ${p.price}$`));

  //3
  const users = [
  { username: "admin", age: 25, isLoggedIn: true },
  { username: "gio", age: 17, isLoggedIn: false },
  { username: "nino", age: 30, isLoggedIn: true },
  { username: "luka", age: 15, isLoggedIn: true }
];

const hasMinor = users.some(user => user.age < 18);
console.log("არსებობს არასრულწლოვანი:", hasMinor);

const allLoggedIn = users.every(user => user.isLoggedIn);
console.log("ყველა ავტორიზებულია:", allLoggedIn);

const validUsers = users.filter(user => user.age >= 18 && user.isLoggedIn);
console.log(validUsers);