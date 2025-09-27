//Jessica Fenn | Employee Tracker Application

// Base or super class
class Employee {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.annualSalary = 0;
  }
}

// Part-time employee subclass
class PartTimeEmployee extends Employee {
  constructor(name, age, payRate, hoursWorked) {
    super(name, age);
    this.payRate = payRate;
    this.hours = hoursWorked;
    this.type = "Part-Time";
    this.calculatePay();
  }

  calculatePay() {
    this.annualSalary = this.payRate * this.hours * 52;
  }
}

// Manager subclass (full-time employees)
class Manager extends Employee {
  constructor(name, age, payRate) {
    super(name, age);
    this.payRate = payRate;
    this.hours = 40;
    this.type = "Manager";
    this.calculatePay();
  }

  calculatePay() {
    this.annualSalary = this.payRate * 40 * 52 - 1000;
  }
}

// Main application class
class Main {
  constructor() {
    // Starter employees (seed data)
    this.employees = [
      new Manager("Linda", 35, 50),
      new PartTimeEmployee("Bob", 42, 15, 20),
      new PartTimeEmployee("Tina", 16, 12, 30),
    ];
    this.run();
  }

  // Main loop
  run() {
    console.clear();
    this.displayEmployees();
    let choice;
    do {
      choice = prompt(
        "Menu:\n1. Add Employee\n2. Remove Employee\n3. Edit Employee\n4. Display Employees\n5. Exit"
      ); //switch statement to handle user choices
      switch (choice) {
        case "1":
          this.addEmployee();
          break;
        case "2":
          this.removeEmployee();
          break;
        case "3":
          this.editEmployee();
          break;
        case "4":
          this.displayEmployees();
          break;
        case "5":
          console.log("End of List!");
          break;
        default:
          console.log("Invalid choice");
      }
    } while (choice !== "5");
  }

  // Add new employee
  addEmployee() {
    console.clear();
    let input = prompt("Enter: name, age, payRate, hours");
    let [name, age, payRate, hours] = input.split(",").map((v) => v.trim());
    age = +age;
    payRate = +payRate;
    hours = +hours;

    let emp;
    if (hours >= 40) {
      emp = new Manager(name, age, payRate);
    } else {
      emp = new PartTimeEmployee(name, age, payRate, hours);
    }
    // Add to array and display
    this.employees.push(emp);
    this.displayEmployees();
  } // Remove employee by ID or name
  removeEmployee() {
    console.clear();
    this.displayEmployees();
    let input = prompt("Enter employee ID or name to remove:");

    // If the input is a number, treat it as an ID
    if (!isNaN(input)) {
      let id = parseInt(input);
      if (id > 0 && id <= this.employees.length) {
        let removed = this.employees.splice(id - 1, 1);
        console.log(`Removed: ${removed[0].name}`);
      } else {
        console.log("Invalid ID");
      }
    } else {
      // Otherwise, treat it as a name
      let index = this.employees.findIndex(
        (e) => e.name.toLowerCase() === input.toLowerCase()
      );
      if (index !== -1) {
        let removed = this.employees.splice(index, 1);
        console.log(`Removed: ${removed[0].name}`);
      } else {
        console.log("Employee not found");
      }
    }

    this.displayEmployees();
  }

  // edit employee pay rate by ID
  editEmployee() {
    console.clear();
    this.displayEmployees();
    let id = +prompt("Enter ID to edit pay rate:");
    if (isNaN(id) || id < 1 || id > this.employees.length) {
      console.log("Invalid ID");
      return;
    }
    let emp = this.employees[id - 1];
    emp.payRate = +prompt(`New pay rate for ${emp.name}:`);
    emp.calculatePay();
    this.displayEmployees();
  }

  // Display all employees
  displayEmployees() {
    console.clear();
    console.log("Bob's Burgers Employee Tracker");
    console.log("ID\tName\tAge\tSalary\thrs\tpay\tType");
    this.employees.forEach((e, i) => {
      console.log(
        `${i + 1}\t${e.name}\t${e.age}\t${e.annualSalary}\t${e.hours}\t${
          e.payRate
        }\t${e.type}`
      );
    });
  }
}

// Entry point (the IIFE)
(function () {
  new Main();
})();
