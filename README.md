# Library Borrowing System

> **A comprehensive TypeScript implementation demonstrating OOP principles with full test coverage**

## 📚 Overview

This project is a simplified Library Borrowing System built from scratch to demonstrate Object-Oriented Programming principles. The system manages books, members, and borrowing operations with complete business rule enforcement.

## 🎯 Features

- **Book Management**: Add, remove, and search for books by title or author
- **Member Registration**: Register library members with unique IDs
- **Borrowing Operations**: Handle book borrowing with automatic validation
- **Business Rules Enforcement**:
  - One book can only be borrowed by one member at a time
  - Members can borrow a maximum of 3 books
  - ISBN and Member IDs must be unique
- **Search Functionality**: Case-insensitive partial matching for titles and authors
- **Full Test Coverage**: 30 comprehensive Jest test cases

## 🏗️ Architecture & OOP Principles

### 1. **Encapsulation** 
- All class properties use private fields (`#`)
- Data access only through public methods and getters
- Example: `#isAvailable` can only be modified through `borrow()` and `returnBook()`

### 2. **Abstraction**
- Clean, simple interfaces hiding complex implementation
- Example: `borrowBook()` method hides the coordination between Book and Member objects

### 3. **Single Responsibility Principle**
- **Book Class**: Manages book data and availability status
- **Member Class**: Manages member data and borrowed books list
- **Library Class**: Coordinates operations between books and members

### 4. **Composition**
- Library is composed of collections of Book and Member objects
- Uses `Map` data structure for efficient lookups and relationships

### 5. **Type Safety**
- TypeScript strict mode ensures type consistency
- Prevents runtime errors through compile-time type checking

## 📁 Project Structure

```
library-system-test/
├── src/
│   ├── LibrarySystem.ts        # Main implementation (Book, Member, Library classes)
│   └── LibrarySystem.test.ts   # Jest test suite (30 test cases)
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── jest.config.js               # Jest configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage report
npm run test:coverage

# Run tests in watch mode (auto-rerun on file changes)
npm run test:watch
```

### Building

```bash
# Compile TypeScript to JavaScript
npm run build
```

## 💻 Usage Example

```typescript
import { Library, Book, Member } from './src/LibrarySystem';

// Create a new library
const library = new Library();

// Add books
const book1 = new Book('Clean Code', 'Robert C. Martin', 'ISBN-001');
const book2 = new Book('Design Patterns', 'Gang of Four', 'ISBN-002');
library.addBook(book1);
library.addBook(book2);

// Register a member
const member = new Member('Alice Johnson', 'M001');
library.registerMember(member);

// Borrow a book
const result = library.borrowBook('M001', 'ISBN-001');
console.log(result.message); 
// Output: "Berhasil meminjam "Clean Code" untuk member Alice Johnson"

// Search for books
const results = library.searchByTitle('Design');
console.log(results); // Returns array with book2

// Return a book
const returnResult = library.returnBook('M001', 'ISBN-001');
console.log(returnResult.message);
// Output: "Berhasil mengembalikan "Clean Code" dari member Alice Johnson"
```

## 🧪 Test Coverage

**Total: 30 Test Cases**

### Book Class (5 tests)
- ✓ Constructor and property initialization
- ✓ Borrow available book
- ✓ Cannot borrow already borrowed book
- ✓ Return borrowed book
- ✓ getInfo() returns complete information

### Member Class (7 tests)
- ✓ Constructor and property initialization
- ✓ New member can borrow books
- ✓ Borrow book successfully
- ✓ Cannot borrow more than 3 books (limit enforcement)
- ✓ Return book successfully
- ✓ Cannot return book not in borrowed list
- ✓ Can borrow again after returning

### Library Class (18 tests)
- ✓ New library is empty
- ✓ Add book successfully
- ✓ Cannot add duplicate ISBN
- ✓ Remove book successfully
- ✓ Remove non-existent book fails
- ✓ Register member successfully
- ✓ Cannot register duplicate member ID
- ✓ Borrow book success (happy path)
- ✓ Borrow fails if member not found
- ✓ Borrow fails if book not found
- ✓ Borrow fails if book already borrowed
- ✓ Borrow fails if member reached limit
- ✓ Return book success
- ✓ Return fails if book not in member's list
- ✓ Search by title finds books
- ✓ Search by title returns empty if not found
- ✓ Search by author finds books
- ✓ Search by author returns empty if not found

### Test Results
```
Test Suites: 1 passed, 1 total
Tests:       30 passed, 30 total
```

## 📝 Code Documentation

All code is extensively commented in **Indonesian** (Bahasa Indonesia) to explain:
- Every class and its purpose
- Every method and its parameters
- Business logic and decision points
- OOP principles being demonstrated
- Test scenarios and assertions

## 🎓 Learning Outcomes

This project demonstrates:

1. **TypeScript Best Practices**
   - Private fields with `#` syntax
   - Strict type checking
   - Interface design

2. **Testing Best Practices**
   - AAA pattern (Arrange-Act-Assert)
   - Unit testing and integration testing
   - Edge case coverage
   - Descriptive test names

3. **OOP Design**
   - Clean class separation
   - Method responsibility
   - Data encapsulation
   - Object composition

4. **Business Rule Implementation**
   - Validation before state changes
   - Guard clauses for error handling
   - Rollback mechanisms for failed operations

## 🛠️ Technologies Used

- **TypeScript**: v5.3.3 - Statically typed superset of JavaScript
- **Jest**: v29.7.0 - Testing framework
- **ts-jest**: v29.1.1 - TypeScript preprocessor for Jest
- **Node.js**: Runtime environment

## 📄 License

MIT License - Feel free to use this project for learning purposes.

## 👨‍💻 Author

Created as a demonstration of OOP principles and testing practices in TypeScript.
