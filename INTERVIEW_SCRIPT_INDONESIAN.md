# 🎤 Script Interview - Library Borrowing System
## Presentasi 30 Menit untuk Technical Interview

---

## 📋 STRUKTUR PRESENTASI (30 Menit)

1. **Pengantar** (3 menit) - Gambaran umum proyek
2. **Arsitektur & Design** (5 menit) - Class structure dan OOP principles
3. **Live Code Walkthrough** (10 menit) - Penjelasan kode dengan highlights
4. **Testing Strategy** (5 menit) - Pendekatan testing dan hasil
5. **Demo Interaktif** (5 menit) - Menjalankan sistem
6. **Q&A Preparation** (2 menit) - Pertanyaan yang mungkin ditanyakan

---

## 🎯 BAGIAN 1: PENGANTAR (3 Menit)

### Opening Statement

> "Selamat pagi/siang. Terima kasih atas kesempatannya. Hari ini saya akan mempresentasikan Library Borrowing System yang saya bangun menggunakan TypeScript dan Jest, dengan fokus pada penerapan prinsip-prinsip OOP yang solid."

### Elevator Pitch (30 detik)

**Apa yang saya bangun:**
- Library Management System lengkap dari scratch
- 3 class utama: Book, Member, dan Library
- 30 test cases dengan 100% passing rate
- Lebih dari 600 baris kode dengan dokumentasi lengkap dalam bahasa Indonesia

### Teknologi Stack (30 detik)

**Tools yang digunakan:**
- **TypeScript 5.3**: Untuk type safety dan modern OOP features
- **Jest 29.7**: Untuk comprehensive testing
- **ts-jest**: Integration antara TypeScript dan Jest
- **Node.js**: Runtime environment

### Mengapa Proyek Ini Menarik (1 menit)

**Highlight Points:**

1. ✅ **Type Safety dengan Private Fields**
   - Menggunakan `#` syntax untuk true private fields
   - TypeScript strict mode untuk maximum safety

2. ✅ **Comprehensive Testing**
   - 30 test cases covering semua scenarios
   - Unit tests + integration tests
   - 100% test pass rate

3. ✅ **Production-Ready Code**
   - Business rules enforcement
   - Error handling yang robust
   - Dokumentasi lengkap setiap baris

### Problem Statement (1 menit)

> "Sistem ini menyelesaikan masalah manajemen perpustakaan dengan requirements berikut:"

**Business Requirements:**
- ✅ Track koleksi buku dan availability
- ✅ Manage members dan borrowed books
- ✅ Enforce borrowing rules (max 3 buku per member)
- ✅ Prevent double borrowing (1 buku = 1 peminjam)
- ✅ Search functionality (by title/author)
- ✅ Validation dan error handling

---

## 🏗️ BAGIAN 2: ARSITEKTUR & DESIGN (5 Menit)

### Class Structure Overview (1 menit)

> "Sistem ini dibangun dengan 3 class yang masing-masing memiliki tanggung jawab yang jelas:"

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
- Member **REFERENCES** Books yang dipinjam

### OOP Principles - Detail Explanation (4 menit)

#### 1️⃣ ENCAPSULATION (1 menit)

> "Prinsip pertama yang saya terapkan adalah Encapsulation."

**Implementasi:**
```typescript
export class Book {
  // ❌ TIDAK bisa diakses dari luar
  #title: string;
  #isAvailable: boolean;
  
  // ✅ Read-only access via getter
  get title(): string {
    return this.#title;
  }
  
  // ✅ Controlled modification via method
  borrow(): boolean {
    if (!this.#isAvailable) return false;
    this.#isAvailable = false; // Hanya bisa diubah di sini
    return true;
  }
}
```

**Benefit:**
- Data tidak bisa diubah sembarangan dari luar
- Semua perubahan state melalui method yang ter-validasi
- Contoh: `book.isAvailable` hanya bisa diubah via `borrow()` atau `returnBook()`

#### 2️⃣ ABSTRACTION (1 menit)

> "Abstraction menyembunyikan kompleksitas koordinasi di balik interface sederhana."

**Implementasi:**
```typescript
// User hanya perlu panggil satu method:
const result = library.borrowBook('M001', 'ISBN-001');

// Di belakang layar, method ini melakukan:
// 1. Validate member exists
// 2. Validate book exists  
// 3. Check book availability
// 4. Check member borrowing limit
// 5. Coordinate state changes (Book + Member)
// 6. Return descriptive result
```

**Benefit:**
- API yang simple dan intuitive
- Kompleksitas tersembunyi
- User tidak perlu tahu detail implementasi

#### 3️⃣ SINGLE RESPONSIBILITY PRINCIPLE (1 menit)

> "Setiap class punya satu tanggung jawab spesifik."

| Class | Responsibility | What it DOESN'T do |
|-------|---------------|-------------------|
| **Book** | Manage data buku & status availability | ❌ Tidak tahu tentang Member |
| **Member** | Manage data member & daftar pinjaman | ❌ Tidak validate business rules |
| **Library** | Coordinate operations & business logic | ❌ Tidak store data directly |

**Example:**
```typescript
// ✅ CORRECT: Book hanya handle own state
class Book {
  borrow(): boolean {
    if (!this.#isAvailable) return false;
    this.#isAvailable = false;
    return true;
  }
}

// Library yang handle koordinasi
class Library {
  borrowBook(memberId, isbn) {
    // Koordinasi antara Book dan Member
    if (book.borrow() && member.borrowBook(book)) {
      return success;
    }
  }
}
```

#### 4️⃣ COMPOSITION (30 detik)

> "Library tersusun dari Book dan Member objects, bukan inherit."

```typescript
class Library {
  // HAS-A relationship (bukan IS-A)
  #books: Map<string, Book>;
  #members: Map<string, Member>;
}
```

**Mengapa Map?**
- O(1) lookup time
- Automatic uniqueness
- Easy existence checking

#### 5️⃣ TYPE SAFETY (30 detik)

> "TypeScript strict mode mencegah type errors di compile-time."

```typescript
addBook(book: Book): boolean {
  // TypeScript memastikan 'book' adalah Book instance
  this.#books.set(book.isbn, book);
}

// Ini akan ERROR di compile-time:
library.addBook("not a book"); // ❌ Type error!
```

---

## 💻 BAGIAN 3: LIVE CODE WALKTHROUGH (10 Menit)

### Book Class - Detail (3 menit)

> "Mari kita lihat implementasi Book class secara detail."

**Buka file:** `src/LibrarySystem.ts` (line 18)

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
      return false; // Sudah dipinjam
    }
    
    // Success path
    this.#isAvailable = false;
    return true;
  }
}
```

**Key Points untuk dijelaskan:**

1. **Private Fields dengan #**
   - `#title`, `#isAvailable` tidak bisa diakses dari luar
   - True private (ES2022+), bukan convention `_private`

2. **Constructor Pattern**
   - Inisialisasi semua fields
   - Default value (`isAvailable = true`)

3. **Guard Clause Pattern**
   - Check kondisi gagal terlebih dahulu
   - Early return untuk clarity

4. **Type Annotations**
   - Setiap parameter dan return type ter-specify
   - Compile-time safety

### Member Class - Limit Logic (3 menit)

> "Member class mendemonstrasikan business rule enforcement."

**Highlight:** Borrowing limit logic

```typescript
export class Member {
  #borrowedBooks: Map<string, Book>;
  static readonly MAX_BORROWED_BOOKS = 3; // Constant

  canBorrow(): boolean {
    // Simple check: sudah mencapai limit?
    return this.#borrowedBooks.size < Member.MAX_BORROWED_BOOKS;
  }

  borrowBook(book: Book): boolean {
    // VALIDATION 1: Check limit
    if (!this.canBorrow()) {
      return false;
    }
    
    // VALIDATION 2: Check duplicate
    if (this.#borrowedBooks.has(book.isbn)) {
      return false; // Sudah dipinjam buku ini
    }
    
    // EXECUTION: Add to map
    this.#borrowedBooks.set(book.isbn, book);
    return true;
  }
}
```

**Key Points:**

1. **Static Constant**
   - `MAX_BORROWED_BOOKS = 3` mudah diubah
   - Single source of truth

2. **Map untuk Storage**
   - Key: ISBN (unique identifier)
   - Value: Book object reference
   - Fast lookup dengan `.has()`

3. **Two-Step Validation**
   - Validate SEBELUM modify state
   - Fail fast dengan early returns

### Library Class - Coordination (4 menit)

> "Library class adalah coordinator yang mengorkestrasi semua operasi."

**Focus:** `borrowBook()` method - integration logic

```typescript
borrowBook(memberId: string, isbn: string): 
  { success: boolean; message: string } {
  
  // STEP 1: Validate member exists
  const member = this.#members.get(memberId);
  if (!member) {
    return {
      success: false,
      message: `Member ${memberId} tidak ditemukan`
    };
  }
  
  // STEP 2: Validate book exists
  const book = this.#books.get(isbn);
  if (!book) {
    return {
      success: false,
      message: `Buku ${isbn} tidak ditemukan`
    };
  }
  
  // STEP 3: Check availability
  if (!book.isAvailable) {
    return {
      success: false,
      message: `"${book.title}" sedang dipinjam`
    };
  }
  
  // STEP 4: Check member limit
  if (!member.canBorrow()) {
    return {
      success: false,
      message: `Sudah mencapai limit (3 buku)`
    };
  }
  
  // STEP 5: COORDINATE state changes
  book.borrow();           // Update book state
  member.borrowBook(book); // Update member state
  
  return {
    success: true,
    message: `✓ Berhasil pinjam "${book.title}"`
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
   - Setiap validation failure langsung return
   - Clean code, easy to read

3. **Coordination Logic**
   - Update 2 objects atomically (Book + Member)
   - Both succeed or both fail (transaction-like)

4. **Descriptive Messages**
   - Setiap error punya message yang jelas
   - Good user experience

---

## 🧪 BAGIAN 4: TESTING STRATEGY (5 Menit)

### Testing Philosophy (1 menit)

> "Testing adalah first-class citizen dalam project ini."

**Statistik:**
- ✅ 30 test cases
- ✅ 100% pass rate
- ✅ Coverage: Unit tests + Integration tests
- ✅ Edge cases included

**Testing Approach:**
- AAA Pattern (Arrange-Act-Assert)
- Descriptive test names
- Every scenario explained in comments

### Test Organization (2 menit)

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

### Critical Test Example (2 menit)

> "Mari saya tunjukkan salah satu test paling penting: borrowing limit enforcement."

**Buka:** `src/LibrarySystem.test.ts` (line ~180)

```typescript
/**
 * TEST: Borrowing Limit Enforcement
 * 
 * TUJUAN: Memastikan member tidak bisa pinjam > 3 buku
 * BUSINESS RULE CRITICAL: MAX 3 buku per member
 * 
 * SCENARIO:
 * 1. Pinjam 3 buku → semua berhasil
 * 2. Coba pinjam buku ke-4 → gagal
 * 3. canBorrow() return false setelah 3 buku
 */
test('tidak bisa meminjam lebih dari 3 buku', () => {
  // ARRANGE - Setup test data
  const member = new Member('Diana', 'M004');
  const books = [
    new Book('Book 1', 'Author', 'ISBN-201'),
    new Book('Book 2', 'Author', 'ISBN-202'),
    new Book('Book 3', 'Author', 'ISBN-203'),
    new Book('Book 4', 'Author', 'ISBN-204'),
  ];
  
  // ACT - Pinjam 3 buku
  member.borrowBook(books[0]); // ✓ Berhasil
  member.borrowBook(books[1]); // ✓ Berhasil
  member.borrowBook(books[2]); // ✓ Berhasil
  
  // ASSERT - After 3 books
  expect(member.borrowedBooks).toHaveLength(3);
  expect(member.canBorrow()).toBe(false);
  
  // ACT - Coba pinjam ke-4
  const result = member.borrowBook(books[3]);
  
  // ASSERT - Peminjaman ke-4 ditolak
  expect(result).toBe(false);
  expect(member.borrowedBooks).toHaveLength(3); // Still 3
});
```

**Mengapa test ini penting:**
- ✅ Test business rule critical
- ✅ Prevent data corruption (over-borrowing)
- ✅ Validate edge case handling

### Test Results (30 detik)

> "Jalankan tests untuk show real results:"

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

## 🚀 BAGIAN 5: DEMO INTERAKTIF (5 Menit)

### Demo Preparation (30 detik)

> "Saya juga membuat interactive demo untuk visualisasi sistem."

**Buka:** `demo.html` di browser

### Demo Flow (4 menit)

#### 1. Run Full Demo (1 menit)

**Action:** Click "▶️ Run Full Demo"

**Yang terjadi:**
1. Menambahkan 5 sample books
2. Register 3 members
3. Melakukan borrowing operations
4. Demonstrasi return book
5. Show console logs real-time

**Point out:**
- ✅ Real-time UI updates
- ✅ Color-coded console (green = success, red = error)
- ✅ Book availability status changes
- ✅ Member borrowed count updates

#### 2. Test Borrowing Limits (1 menit)

**Action:** Click "🧪 Test Limits"

**Yang ditunjukkan:**
- Member meminjam 3 buku → berhasil
- Try buku ke-4 → ditolak dengan message jelas
- Console menunjukkan enforcement

**Highlight:**
> "Perhatikan bagaimana sistem enforce business rule secara otomatis."

#### 3. Test Search (1 menit)

**Action:** Click "🔍 Test Search"

**Demonstrasi:**
- Search "typescript" → finds 2 books (case-insensitive)
- Search "martin" → finds books by Robert Martin
- Partial matching works

**Highlight:**
> "Search functionality dengan case-insensitive dan partial matching."

#### 4. Show OOP Principles (1 menit)

**Action:** Click "🎓 Show OOP Principles"

**Yang ditampilkan:**
- List semua 5 OOP principles
- Checkmarks untuk implementasi
- Summary di console

**Highlight:**
> "Ini adalah reminder visual dari semua prinsip OOP yang telah kita implementasikan."

---

## 🎯 BAGIAN 6: Q&A PREPARATION (2 Menit)

### Pertanyaan yang Mungkin Ditanyakan

#### Q1: "Mengapa pakai Map instead of Array?"

**Jawaban:**
> "Saya pilih Map untuk beberapa alasan:
> 1. **Performance**: O(1) lookup by ISBN/MemberID vs O(n) di Array
> 2. **Uniqueness**: Map guarantee key uniqueness otomatis
> 3. **Existence Check**: `.has()` method sangat convenient
> 4. **Real-world scalability**: Untuk library besar, Map lebih efficient"

#### Q2: "Bagaimana handle race conditions atau concurrent borrowing?"

**Jawaban:**
> "Good question! Untuk current implementation:
> - Ini adalah synchronous, single-threaded JavaScript
> - Untuk production dengan concurrent requests, kita perlu:
>   1. Database transactions
>   2. Optimistic locking
>   3. Request queuing
> - Tapi architecture saat ini sudah support untuk di-scale:
>   - Clear state management
>   - Atomic operations dalam borrowBook()
>   - Easy to add locking mechanism"

#### Q3: "What about database persistence?"

**Jawaban:**
> "Current implementation adalah in-memory untuk simplicity dan testing.
> Untuk add persistence:
> 1. **Repository Pattern**: Extract data access ke repository layer
> 2. **Interface**: `IBookRepository`, `IMemberRepository`
> 3. **Implementation**: Could be SQL, MongoDB, atau file-based
> 4. **No business logic changes**: Library class tetap sama
> 
> Separation of concerns kita sudah ready untuk ini."

#### Q4: "How would you extend this system?"

**Jawaban:**
> "Beberapa enhancements yang bisa ditambahkan:
> 
> **Features:**
> - Due dates & late fees
> - Book reservation system
> - Different member types (student, faculty) dengan different limits
> - Notification system
> 
> **Architecture:**
> - Event system untuk audit trail
> - Observer pattern untuk notifications
> - Strategy pattern untuk different borrowing rules
> 
> **Infrastructure:**
> - REST API layer
> - Database persistence
> - Authentication & authorization
> - Logging & monitoring"

#### Q5: "How do you ensure code quality?"

**Jawaban:**
> "Multi-layered approach:
> 1. **TypeScript strict mode**: Catch type errors at compile-time
> 2. **Comprehensive tests**: 30 test cases dengan 100% pass
> 3. **Code documentation**: Setiap line ada explanation
> 4. **Design patterns**: OOP principles consistently applied
> 5. **Git workflow**: (if applicable) PR reviews, CI/CD
> 
> Quality adalah priority, bukan afterthought."

---

## ✨ CLOSING STATEMENT (30 Detik)

> "Terima kasih atas perhatiannya. 
> 
> Project ini mendemonstrasikan kemampuan saya dalam:
> - ✅ TypeScript development dengan OOP principles yang solid
> - ✅ Comprehensive testing approach
> - ✅ Clean code dengan dokumentasi lengkap
> - ✅ Business logic implementation
> - ✅ Problem-solving dan design thinking
> 
> Saya siap untuk pertanyaan lebih lanjut atau deep-dive ke bagian manapun yang Bapak/Ibu tertarik."

---

## 📊 CHEAT SHEET - Key Numbers

**Untuk Quick Reference:**
- Classes: 3 (Book, Member, Library)
- Lines of code: 600+ (implementation)
- Test cases: 30 (semua passing ✅)
- Test lines: 800+
- OOP Principles: 5 demonstrated
- Business rules: 5 enforced
- Time to build: [sesuaikan]
- Coverage: 100% of core functionality

---

## 🎬 TIPS PRESENTASI

1. **Pace Yourself**: 30 menit cepat, jangan rush
2. **Eye Contact**: Engage dengan interviewer
3. **Enthusiasm**: Show passion untuk code quality
4. **Be Ready to Go Deeper**: Siap explain any part dalam detail
5. **Confidence**: You built something solid!

**Good luck! 🚀**
