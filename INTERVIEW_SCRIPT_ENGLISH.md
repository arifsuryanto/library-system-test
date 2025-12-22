# 🎤 Interview Script - Library Borrowing System
## 30-Minute Technical Interview Presentation

---

## 📋 PRESENTATION STRUCTURE (30 Minutes)

1. **Introduction** (3 min) - Project overview
2. **Architecture & Design** (5 min) - Class structure and OOP principles
3. **Live Code Walkthrough** (10 min) - Code explanation with highlights
4. **Testing Strategy** (5 min) - Testing approach and results
5. **Interactive Demo** (5 min) - Running the system
6. **Q&A Preparation** (2 min) - Anticipated questions

---

## 🎯 SECTION 1: INTRODUCTION (3 Minutes)

### Opening Statement

> "Good morning/afternoon. Thank you for this opportunity. Today I'll be presenting a Library Borrowing System I built using TypeScript and Jest, with a strong focus on solid OOP principles."

### Elevator Pitch (30 seconds)

**What I built:**
- Complete Library Management System from scratch
- 3 core classes: Book, Member, and Library
- 30 test cases with 100% passing rate
- 600+ lines of code with comprehensive Indonesian documentation

### Technology Stack (30 seconds)

**Tools used:**
- **TypeScript 5.3**: For type safety and modern OOP features
- **Jest 29.7**: For comprehensive testing
- **ts-jest**: TypeScript integration with Jest
- **Node.js**: Runtime environment

### Why This Project Stands Out (1 minute)

**Highlight Points:**

1. ✅ **Type Safety with Private Fields**
   - Using `#` syntax for true private fields
   - TypeScript strict mode for maximum safety

2. ✅ **Comprehensive Testing**
   - 30 test cases covering all scenarios
   - Unit tests + integration tests
   - 100% test pass rate

3. ✅ **Production-Ready Code**
   - Business rules enforcement
   - Robust error handling
   - Complete line-by-line documentation

### Problem Statement (1 minute)

> "This system solves library management challenges with the following requirements:"

**Business Requirements:**
- ✅ Track book collection and availability
- ✅ Manage members and borrowed books
- ✅ Enforce borrowing rules (max 3 books per member)
- ✅ Prevent double borrowing (1 book = 1 borrower)
- ✅ Search functionality (by title/author)
- ✅ Validation and error handling

---

## 🏗️ SECTION 2: ARCHITECTURE & DESIGN (5 Minutes)

### Class Structure Overview (1 minute)

> "The system is built with 3 classes, each with clear responsibilities:"

```
┌─────────────────────────────────────┐
│           Library Class             │
│  (Coordinator & Business Logic)     │
└─────────────┬───────────────────────┘
              │
              │ COMPOSITION
              │
       ┌──────┴──────┐
       │             │
┌──────▼──────┐ ┌───▼──────────┐
│ Book Class  │ │ Member Class │
│ (Data & State)│ │(Data & List)│
└─────────────┘ └──────────────┘
```

**Relationships:**
- Library **CONTAINS** Books (Map<ISBN, Book>)
- Library **CONTAINS** Members (Map<MemberID, Member>)
- Member **REFERENCES** borrowed Books

### OOP Principles - Detailed Explanation (4 minutes)

#### 1️⃣ ENCAPSULATION (1 minute)

> "The first principle I implemented is Encapsulation."

**Implementation:**
```typescript
export class Book {
  // ❌ NOT accessible from outside
  #title: string;
  #isAvailable: boolean;
  
  // ✅ Read-only access via getter
  get title(): string {
    return this.#title;
  }
  
  // ✅ Controlled modification via method
  borrow(): boolean {
    if (!this.#isAvailable) return false;
    this.#isAvailable = false; // Only modifiable here
    return true;
  }
}
```

**Benefit:**
- Data cannot be arbitrarily changed from outside
- All state changes go through validated methods
- Example: `book.isAvailable` can only be modified via `borrow()` or `returnBook()`

#### 2️⃣ ABSTRACTION (1 minute)

> "Abstraction hides coordination complexity behind a simple interface."

**Implementation:**
```typescript
// User only needs to call one method:
const result = library.borrowBook('M001', 'ISBN-001');

// Behind the scenes, this method:
// 1. Validates member exists
// 2. Validates book exists  
// 3. Checks book availability
// 4. Checks member borrowing limit
// 5. Coordinates state changes (Book + Member)
// 6. Returns descriptive result
```

**Benefit:**
- Simple and intuitive API
- Complexity is hidden
- Users don't need to know implementation details

#### 3️⃣ SINGLE RESPONSIBILITY PRINCIPLE (1 minute)

> "Each class has one specific responsibility."

| Class | Responsibility | What it DOESN'T do |
|-------|---------------|-------------------|
| **Book** | Manage book data & availability status | ❌ Doesn't know about Members |
| **Member** | Manage member data & borrowed list | ❌ Doesn't validate business rules |
| **Library** | Coordinate operations & business logic | ❌ Doesn't store data directly |

**Example:**
```typescript
// ✅ CORRECT: Book only handles own state
class Book {
  borrow(): boolean {
    if (!this.#isAvailable) return false;
    this.#isAvailable = false;
    return true;
  }
}

// Library handles coordination
class Library {
  borrowBook(memberId, isbn) {
    // Coordinates between Book and Member
    if (book.borrow() && member.borrowBook(book)) {
      return success;
    }
  }
}
```

#### 4️⃣ COMPOSITION (30 seconds)

> "Library is composed of Book and Member objects, not inherited."

```typescript
class Library {
  // HAS-A relationship (not IS-A)
  #books: Map<string, Book>;
  #members: Map<string, Member>;
}
```

**Why Map?**
- O(1) lookup time
- Automatic uniqueness
- Easy existence checking

#### 5️⃣ TYPE SAFETY (30 seconds)

> "TypeScript strict mode prevents type errors at compile-time."

```typescript
addBook(book: Book): boolean {
  // TypeScript ensures 'book' is a Book instance
  this.#books.set(book.isbn, book);
}

// This will ERROR at compile-time:
library.addBook("not a book"); // ❌ Type error!
```

---

## 💻 SECTION 3: LIVE CODE WALKTHROUGH (10 Minutes)

### Book Class - Detailed (3 minutes)

> "Let me walk you through the Book class implementation in detail."

**Open file:** `src/LibrarySystem.ts` (line 18)

```typescript
export class Book {
  // ENCAPSULATION: All fields private
  #title: string;
  #author: string;
  #isbn: string;
  #isAvailable: boolean;

  constructor(title: string, author: string, isbn: string) {
    this.#title = title;
    this.#author = author;
    this.#isbn = isbn;
    this.#isAvailable = true; // Default state
  }

  // Public getters for read access
  get title(): string { return this.#title; }
  get isAvailable(): boolean { return this.#isAvailable; }

  // Business logic method
  borrow(): boolean {
    // Guard clause - fail fast
    if (!this.#isAvailable) {
      return false; // Already borrowed
    }
    
    // Success path
    this.#isAvailable = false;
    return true;
  }
}
```

**Key Points to explain:**

1. **Private Fields with #**
   - `#title`, `#isAvailable` not accessible from outside
   - True private (ES2022+), not convention `_private`

2. **Constructor Pattern**
   - Initialize all fields
   - Default value (`isAvailable = true`)

3. **Guard Clause Pattern**
   - Check failure conditions first
   - Early return for clarity

4. **Type Annotations**
   - Every parameter and return type specified
   - Compile-time safety

### Member Class - Limit Logic (3 minutes)

> "The Member class demonstrates business rule enforcement."

**Highlight:** Borrowing limit logic

```typescript
export class Member {
  #borrowedBooks: Map<string, Book>;
  static readonly MAX_BORROWED_BOOKS = 3; // Constant

  canBorrow(): boolean {
    // Simple check: reached limit?
    return this.#borrowedBooks.size < Member.MAX_BORROWED_BOOKS;
  }

  borrowBook(book: Book): boolean {
    // VALIDATION 1: Check limit
    if (!this.canBorrow()) {
      return false;
    }
    
    // VALIDATION 2: Check duplicate
    if (this.#borrowedBooks.has(book.isbn)) {
      return false; // Already borrowed this book
    }
    
    // EXECUTION: Add to map
    this.#borrowedBooks.set(book.isbn, book);
    return true;
  }
}
```

**Key Points:**

1. **Static Constant**
   - `MAX_BORROWED_BOOKS = 3` easy to change
   - Single source of truth

2. **Map for Storage**
   - Key: ISBN (unique identifier)
   - Value: Book object reference
   - Fast lookup with `.has()`

3. **Two-Step Validation**
   - Validate BEFORE modifying state
   - Fail fast with early returns

### Library Class - Coordination (4 minutes)

> "The Library class is the coordinator that orchestrates all operations."

**Focus:** `borrowBook()` method - integration logic

```typescript
borrowBook(memberId: string, isbn: string): 
  { success: boolean; message: string } {
  
  // STEP 1: Validate member exists
  const member = this.#members.get(memberId);
  if (!member) {
    return {
      success: false,
      message: `Member ${memberId} not found`
    };
  }
  
  // STEP 2: Validate book exists
  const book = this.#books.get(isbn);
  if (!book) {
    return {
      success: false,
      message: `Book ${isbn} not found`
    };
  }
  
  // STEP 3: Check availability
  if (!book.isAvailable) {
    return {
      success: false,
      message: `"${book.title}" is currently borrowed`
    };
  }
  
  // STEP 4: Check member limit
  if (!member.canBorrow()) {
    return {
      success: false,
      message: `Reached limit (3 books max)`
    };
  }
  
  // STEP 5: COORDINATE state changes
  book.borrow();           // Update book state
  member.borrowBook(book); // Update member state
  
  return {
    success: true,
    message: `✓ Successfully borrowed "${book.title}"`
  };
}
```

**Key Points:**

1. **4-Step Validation**
   - Member exists?
   - Book exists?
   - Book available?
   - Member can borrow?

2. **Early Returns**
   - Each validation failure returns immediately
   - Clean code, easy to read

3. **Coordination Logic**
   - Update 2 objects atomically (Book + Member)
   - Both succeed or both fail (transaction-like)

4. **Descriptive Messages**
   - Each error has a clear message
   - Good user experience

---

## 🧪 SECTION 4: TESTING STRATEGY (5 Minutes)

### Testing Philosophy (1 minute)

> "Testing is a first-class citizen in this project."

**Statistics:**
- ✅ 30 test cases
- ✅ 100% pass rate
- ✅ Coverage: Unit tests + Integration tests
- ✅ Edge cases included

**Testing Approach:**
- AAA Pattern (Arrange-Act-Assert)
- Descriptive test names
- Every scenario explained in comments

### Test Organization (2 minutes)

**Structure:**
```
Book Class Tests (5 tests)
├── Constructor & properties
├── Borrow available book
├── Cannot borrow borrowed book
├── Return book
└── getInfo() method

Member Class Tests (7 tests)
├── Constructor & properties  
├── canBorrow() logic
├── Borrow book successfully
├── ⭐ Borrowing limit enforcement (CRITICAL)
├── Return book successfully
├── Return non-borrowed book
└── canBorrow() after return

Library Class Tests (18 tests)
├── Book management (4 tests)
├── Member management (2 tests)
├── ⭐ Borrowing operations (5 integration tests)
├── Return operations (2 tests)
└── Search functionality (4 tests)
```

### Critical Test Example (2 minutes)

> "Let me show you one of the most important tests: borrowing limit enforcement."

**Open:** `src/LibrarySystem.test.ts` (line ~180)

```typescript
/**
 * TEST: Borrowing Limit Enforcement
 * 
 * PURPOSE: Ensure member cannot borrow more than 3 books
 * CRITICAL BUSINESS RULE: MAX 3 books per member
 * 
 * SCENARIO:
 * 1. Borrow 3 books → all succeed
 * 2. Try to borrow 4th book → fails
 * 3. canBorrow() returns false after 3 books
 */
test('cannot borrow more than 3 books', () => {
  // ARRANGE - Setup test data
  const member = new Member('Diana', 'M004');
  const books = [
    new Book('Book 1', 'Author', 'ISBN-201'),
    new Book('Book 2', 'Author', 'ISBN-202'),
    new Book('Book 3', 'Author', 'ISBN-203'),
    new Book('Book 4', 'Author', 'ISBN-204'),
  ];
  
  // ACT - Borrow 3 books
  member.borrowBook(books[0]); // ✓ Success
  member.borrowBook(books[1]); // ✓ Success
  member.borrowBook(books[2]); // ✓ Success
  
  // ASSERT - After 3 books
  expect(member.borrowedBooks).toHaveLength(3);
  expect(member.canBorrow()).toBe(false);
  
  // ACT - Try to borrow 4th
  const result = member.borrowBook(books[3]);
  
  // ASSERT - 4th borrowing rejected
  expect(result).toBe(false);
  expect(member.borrowedBooks).toHaveLength(3); // Still 3
});
```

**Why this test matters:**
- ✅ Tests critical business rule
- ✅ Prevents data corruption (over-borrowing)
- ✅ Validates edge case handling

### Test Results (30 seconds)

> "Let's run the tests to show real results:"

```bash
npm test
```

**Expected output:**
```
Test Suites: 1 passed, 1 total
Tests:       30 passed, 30 total
Time:        1.753 s
```

---

## 🚀 SECTION 5: INTERACTIVE DEMO (5 Minutes)

### Demo Preparation (30 seconds)

> "I also created an interactive demo to visualize the system."

**Open:** `demo.html` in browser

### Demo Flow (4 minutes)

#### 1. Run Full Demo (1 minute)

**Action:** Click "▶️ Run Full Demo"

**What happens:**
1. Adds 5 sample books
2. Registers 3 members
3. Performs borrowing operations
4. Demonstrates book return
5. Shows real-time console logs

**Point out:**
- ✅ Real-time UI updates
- ✅ Color-coded console (green = success, red = error)
- ✅ Book availability status changes
- ✅ Member borrowed count updates

#### 2. Test Borrowing Limits (1 minute)

**Action:** Click "🧪 Test Limits"

**What's shown:**
- Member borrows 3 books → succeeds
- Tries 4th book → rejected with clear message
- Console shows enforcement

**Highlight:**
> "Notice how the system automatically enforces business rules."

#### 3. Test Search (1 minute)

**Action:** Click "🔍 Test Search"

**Demonstrates:**
- Search "typescript" → finds 2 books (case-insensitive)
- Search "martin" → finds books by Robert Martin
- Partial matching works

**Highlight:**
> "Search functionality with case-insensitive and partial matching."

#### 4. Show OOP Principles (1 minute)

**Action:** Click "🎓 Show OOP Principles"

**What's displayed:**
- List of all 5 OOP principles
- Checkmarks for implementations
- Summary in console

**Highlight:**
> "This is a visual reminder of all the OOP principles we've implemented."

---

## 🎯 SECTION 6: Q&A PREPARATION (2 Minutes)

### Anticipated Questions

#### Q1: "Why use Map instead of Array?"

**Answer:**
> "I chose Map for several reasons:
> 1. **Performance**: O(1) lookup by ISBN/MemberID vs O(n) in Array
> 2. **Uniqueness**: Map guarantees key uniqueness automatically
> 3. **Existence Check**: `.has()` method is very convenient
> 4. **Real-world scalability**: For large libraries, Map is more efficient"

#### Q2: "How would you handle race conditions or concurrent borrowing?"

**Answer:**
> "Great question! For the current implementation:
> - This is synchronous, single-threaded JavaScript
> - For production with concurrent requests, we'd need:
>   1. Database transactions
>   2. Optimistic locking
>   3. Request queuing
> - But the current architecture already supports scaling:
>   - Clear state management
>   - Atomic operations in borrowBook()
>   - Easy to add locking mechanism"

#### Q3: "What about database persistence?"

**Answer:**
> "Current implementation is in-memory for simplicity and testing.
> To add persistence:
> 1. **Repository Pattern**: Extract data access to repository layer
> 2. **Interface**: `IBookRepository`, `IMemberRepository`
> 3. **Implementation**: Could be SQL, MongoDB, or file-based
> 4. **No business logic changes**: Library class stays the same
> 
> Our separation of concerns is ready for this."

#### Q4: "How would you extend this system?"

**Answer:**
> "Several possible enhancements:
> 
> **Features:**
> - Due dates & late fees
> - Book reservation system
> - Different member types (student, faculty) with different limits
> - Notification system
> 
> **Architecture:**
> - Event system for audit trail
> - Observer pattern for notifications
> - Strategy pattern for different borrowing rules
> 
> **Infrastructure:**
> - REST API layer
> - Database persistence
> - Authentication & authorization
> - Logging & monitoring"

#### Q5: "How do you ensure code quality?"

**Answer:**
> "Multi-layered approach:
> 1. **TypeScript strict mode**: Catch type errors at compile-time
> 2. **Comprehensive tests**: 30 test cases with 100% pass
> 3. **Code documentation**: Every line has explanation
> 4. **Design patterns**: OOP principles consistently applied
> 5. **Git workflow**: (if applicable) PR reviews, CI/CD
> 
> Quality is a priority, not an afterthought."

---

## ✨ CLOSING STATEMENT (30 Seconds)

> "Thank you for your attention. 
> 
> This project demonstrates my capabilities in:
> - ✅ TypeScript development with solid OOP principles
> - ✅ Comprehensive testing approach
> - ✅ Clean code with complete documentation
> - ✅ Business logic implementation
> - ✅ Problem-solving and design thinking
> 
> I'm ready for any further questions or to deep-dive into any section you're interested in."

---

## 📊 CHEAT SHEET - Key Numbers

**For Quick Reference:**
- Classes: 3 (Book, Member, Library)
- Lines of code: 600+ (implementation)
- Test cases: 30 (all passing ✅)
- Test lines: 800+
- OOP Principles: 5 demonstrated
- Business rules: 5 enforced
- Time to build: [adjust accordingly]
- Coverage: 100% of core functionality

---

## 🎬 PRESENTATION TIPS

1. **Pace Yourself**: 30 minutes goes fast, don't rush
2. **Eye Contact**: Engage with the interviewer
3. **Enthusiasm**: Show passion for code quality
4. **Be Ready to Go Deeper**: Prepared to explain any part in detail
5. **Confidence**: You built something solid!

**Good luck! 🚀**
