# Week 5 – Day 2: Student Records — Objects in Practice

## Learning Objectives

By completing this classwork, I practised how to:

- Create and work with JavaScript objects.
- Access and modify object properties.
- Use object methods and the `this` keyword.
- Work with nested objects and arrays.
- Use built-in methods such as `Object.entries()`, `Object.values()`, and `Object.fromEntries()`.
- Work with arrays of objects using methods such as `map()`, `reduce()`, and `find()`.
- Understand object references and shallow versus deep copying.
- Update objects without mutating the original data.

---

## Part 1: Working with a Single Object

### Question 1: Create a Profile Object

Created a profile object containing:

- Name
- Age
- City
- Skills (array)
- Social media information (nested object)
- An `introduce()` method

The `introduce()` method uses `this` to access the object's properties and return an introduction sentence.

**Concepts practised:** Object creation, arrays inside objects, nested objects, methods, and the `this` keyword.

### Question 2: Add, Update, and Delete Properties

Performed three operations on the profile object:

- Added a new `phone` property.
- Updated the `age` property.
- Deleted the `linkedin` property from the nested `social` object.

**Concepts practised:** Adding, updating, and deleting object properties.

### Question 3: Print Every Key and Value

Used `Object.entries()` with a `for...of` loop and destructuring to print every key and its corresponding value.

**Concepts practised:** `Object.entries()`, `for...of`, and destructuring.

### Question 4: Read a Property Using a Variable Key

Used a variable to access an object property dynamically with bracket notation.

**Concepts practised:** Dynamic property access and bracket notation.

---

## Part 2: Working with an Array of Objects

Used a `cohort` array containing four students: Aline, Eric, Grace, and Jean.

Each student object contains:

- `id`
- `name`
- `scores` (nested object containing HTML, CSS, and JavaScript scores)
- `city`

### Question 5: Calculate Student Averages

Created a `getAverage(student)` function to calculate the average score of each student.

Used:

- `Object.values()` to get the student's scores.
- `reduce()` to calculate the total.
- `length` to count the number of scores.

**Concepts practised:** Functions, `Object.values()`, and `reduce()`.

### Question 6: Create a New Array with Average Properties

Used `map()` and the spread operator to create a new array called `studentsWithAverage`.

Each student in the new array contains the original information plus an additional `average` property.

The original `cohort` array remains unchanged.

**Concepts practised:** `map()`, spread operator, and avoiding mutation.

### Question 7: Find the Top Student

Identified the student with the highest average score.

**Concepts practised:** Array searching, comparison, and working with calculated values.

### Question 8: Group Students by City

Grouped students according to their cities.

Students from the same city are placed together in the same group.

**Concepts practised:** `reduce()` or `Object.groupBy()` and data grouping.

### Question 9: Create a Student Lookup Object

Used `Object.fromEntries()` to create a lookup object where each student's ID is the key and their name is the value.

Example structure:

```javascript
{
  1: "Aline",
  2: "Eric",
  3: "Grace",
  4: "Jean"
}
```

**Concepts practised:** `Object.fromEntries()`, `Object.entries()`, and transforming data.

---

## Part 3: Understanding Object References

### Question 10: Demonstrate the Reference Problem

Assigned an existing student object to another variable:

```javascript
const copy = cohort[0];
```

Changed the student's city through the new variable and observed that the original object was also changed.

**Concepts practised:** Object references and shared memory.

### Question 11: Fix the Reference Problem Using Spread

Used the spread operator to create a shallow copy of the student object.

Then changed a nested property inside `scores` to demonstrate that nested objects are still shared between the original and the copy.

**Concepts practised:** Shallow copying and nested object references.

### Question 12: Use structuredClone() for Deep Copying

Used `structuredClone()` to create a deep copy of the student object.

Changed properties in the copied object and confirmed that the original object remained unchanged, including its nested `scores` object.

**Concepts practised:** Deep copying and `structuredClone()`.

### Question 13: Update a Student's Score Without Mutation

Created an `updateScore(student, subject, value)` function.

The function returns a new student object with the updated score while keeping the original student object unchanged.

**Concepts practised:** Immutability, spread operator, nested object copying, and functions.

---

## Key JavaScript Methods and Features Practised

| Method / Feature | Purpose |
|---|---|
| `Object.entries()` | Returns an object's key-value pairs. |
| `Object.values()` | Returns an object's property values. |
| `Object.fromEntries()` | Creates an object from key-value pairs. |
| `Object.keys()` | Returns an object's property keys. |
| `map()` | Creates a new array by transforming elements. |
| `reduce()` | Combines array elements into one result. |
| `find()` | Finds the first element matching a condition. |
| `for...of` | Iterates over iterable values. |
| Spread operator (`...`) | Copies and expands object properties. |
| `structuredClone()` | Creates a deep copy of supported data. |
| `this` | Refers to the object executing a method. |

## Conclusion

This classwork strengthened my understanding of JavaScript objects and how they are used to organise and manipulate data.

I practised working with individual objects, arrays of objects, nested properties, object methods, and built-in JavaScript methods. I also learned the difference between references, shallow copies, and deep copies, and how to update data without modifying the original objects.

These concepts provide an important foundation for working with structured data in modern JavaScript applications.