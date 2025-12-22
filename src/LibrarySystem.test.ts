/**
 * ============================================================================
 * LIBRARY SYSTEM TEST SUITE - JEST IMPLEMENTATION
 * ============================================================================
 * 
 * File ini berisi comprehensive unit tests untuk semua class dalam Library System
 * 
 * STRUKTUR TEST:
 * 1. Book Class Tests - testing encapsulation dan behavior
 * 2. Member Class Tests - testing borrowing rules dan state management
 * 3. Library Class Tests - testing coordination dan business logic
 * 
 * TESTING STRATEGY:
 * - Setiap test case fokus pada satu behavior spesifik
 * - Menggunakan AAA pattern: Arrange, Act, Assert
 * - Test both happy path dan edge cases
 */

import { Book, Member, Library } from './LibrarySystem';

// ============================================================================
// TEST SUITE 1: BOOK CLASS
// ============================================================================
/**
 * Test suite untuk Book class
 * 
 * YANG DITEST:
 * - Constructor dan initialization
 * - Getter methods (encapsulation)
 * - Borrow behavior
 * - Return behavior
 * - GetInfo method
 */
describe('Book Class', () => {

    /**
     * TEST 1: Constructor dan Basic Properties
     * 
     * TUJUAN: Memastikan Book object dibuat dengan benar
     * YANG DICEK: 
     * - Semua properties ter-set dengan nilai yang diberikan
     * - Status awal buku adalah available
     * 
     * ARRANGE: Siapkan data untuk membuat buku
     * ACT: Buat Book object
     * ASSERT: Verifikasi semua properties benar
     */
    test('harus membuat Book object dengan properties yang benar', () => {
        // ARRANGE - Siapkan test data
        const title = 'Clean Code';
        const author = 'Robert C. Martin';
        const isbn = 'ISBN-001';

        // ACT - Buat Book object
        const book = new Book(title, author, isbn);

        // ASSERT - Verifikasi properties
        expect(book.title).toBe(title);           // Cek judul sesuai
        expect(book.author).toBe(author);         // Cek pengarang sesuai
        expect(book.isbn).toBe(isbn);             // Cek ISBN sesuai
        expect(book.isAvailable).toBe(true);      // Cek status awal tersedia
    });

    /**
     * TEST 2: Borrowing Buku yang Tersedia
     * 
     * TUJUAN: Memastikan buku bisa dipinjam saat tersedia
     * BUSINESS RULE: Buku available dapat dipinjam
     * 
     * EXPECTED BEHAVIOR:
     * - borrow() return true
     * - isAvailable berubah jadi false
     */
    test('harus bisa meminjam buku yang tersedia', () => {
        // ARRANGE - Buat buku baru (otomatis available)
        const book = new Book('TypeScript Basics', 'Jane Doe', 'ISBN-002');

        // ACT - Pinjam buku
        const result = book.borrow();

        // ASSERT
        expect(result).toBe(true);                // Peminjaman berhasil
        expect(book.isAvailable).toBe(false);     // Status berubah jadi tidak tersedia
    });

    /**
     * TEST 3: Borrowing Buku yang Sudah Dipinjam
     * 
     * TUJUAN: Memastikan buku tidak bisa dipinjam lagi saat sudah dipinjam
     * BUSINESS RULE: Satu buku hanya bisa dipinjam satu orang dalam satu waktu
     * 
     * EXPECTED BEHAVIOR:
     * - Peminjaman pertama berhasil
     * - Peminjaman kedua gagal (return false)
     * - Status tetap not available
     */
    test('tidak bisa meminjam buku yang sudah dipinjam', () => {
        // ARRANGE - Buat dan pinjam buku
        const book = new Book('Design Patterns', 'Gang of Four', 'ISBN-003');
        book.borrow(); // Peminjaman pertama

        // ACT - Coba pinjam lagi
        const result = book.borrow();

        // ASSERT
        expect(result).toBe(false);               // Peminjaman kedua gagal
        expect(book.isAvailable).toBe(false);     // Status masih not available
    });

    /**
     * TEST 4: Mengembalikan Buku
     * 
     * TUJUAN: Memastikan buku bisa dikembalikan
     * EXPECTED BEHAVIOR:
     * - Setelah returnBook(), status kembali available
     */
    test('harus bisa mengembalikan buku yang dipinjam', () => {
        // ARRANGE - Buat dan pinjam buku
        const book = new Book('Refactoring', 'Martin Fowler', 'ISBN-004');
        book.borrow(); // Pinjam dulu

        // ACT - Kembalikan buku
        book.returnBook();

        // ASSERT
        expect(book.isAvailable).toBe(true);      // Status kembali tersedia
    });

    /**
     * TEST 5: GetInfo Method
     * 
     * TUJUAN: Memastikan getInfo() mengembalikan semua data dengan benar
     * USE CASE: Untuk display atau logging
     */
    test('getInfo() harus mengembalikan semua informasi buku', () => {
        // ARRANGE
        const book = new Book('Test Book', 'Test Author', 'ISBN-005');

        // ACT
        const info = book.getInfo();

        // ASSERT - Verifikasi semua field ada dan benar
        expect(info.title).toBe('Test Book');
        expect(info.author).toBe('Test Author');
        expect(info.isbn).toBe('ISBN-005');
        expect(info.isAvailable).toBe(true);
    });
});

// ============================================================================
// TEST SUITE 2: MEMBER CLASS
// ============================================================================
/**
 * Test suite untuk Member class
 * 
 * YANG DITEST:
 * - Constructor dan properties
 * - canBorrow() logic
 * - borrowBook() behavior
 * - returnBook() behavior
 * - Borrowed books limit enforcement
 */
describe('Member Class', () => {

    /**
     * TEST 6: Constructor dan Basic Properties
     * 
     * TUJUAN: Memastikan Member object dibuat dengan benar
     */
    test('harus membuat Member object dengan properties yang benar', () => {
        // ARRANGE & ACT
        const member = new Member('Alice Johnson', 'M001');

        // ASSERT
        expect(member.name).toBe('Alice Johnson');
        expect(member.memberId).toBe('M001');
        expect(member.borrowedBooks).toHaveLength(0);  // Awalnya belum pinjam buku
    });

    /**
     * TEST 7: canBorrow() - Member Baru
     * 
     * TUJUAN: Member baru harus bisa meminjam
     * BUSINESS RULE: Limit 3 buku per member
     */
    test('member baru harus bisa meminjam buku', () => {
        // ARRANGE
        const member = new Member('Bob Smith', 'M002');

        // ACT & ASSERT
        expect(member.canBorrow()).toBe(true);  // Belum pinjam apa-apa, pasti bisa
    });

    /**
     * TEST 8: borrowBook() - Meminjam Buku
     * 
     * TUJUAN: Memastikan member bisa meminjam buku
     * EXPECTED BEHAVIOR:
     * - borrowBook() return true
     * - Buku masuk ke daftar borrowedBooks
     */
    test('harus bisa meminjam buku dan menambahkannya ke daftar', () => {
        // ARRANGE
        const member = new Member('Charlie Brown', 'M003');
        const book = new Book('JavaScript Basics', 'John Doe', 'ISBN-101');

        // ACT
        const result = member.borrowBook(book);

        // ASSERT
        expect(result).toBe(true);                      // Peminjaman berhasil
        expect(member.borrowedBooks).toHaveLength(1);   // Daftar berisi 1 buku
        expect(member.borrowedBooks[0]).toBe(book);     // Buku yang tepat
    });

    /**
     * TEST 9: Borrowing Limit Enforcement
     * 
     * TUJUAN: Memastikan member tidak bisa pinjam lebih dari 3 buku
     * BUSINESS RULE CRITICAL: MAX 3 buku per member
     * 
     * SCENARIO:
     * 1. Pinjam 3 buku → semua berhasil
     * 2. Coba pinjam buku ke-4 → gagal
     * 3. canBorrow() return false setelah 3 buku
     */
    test('tidak bisa meminjam lebih dari 3 buku', () => {
        // ARRANGE - Buat member dan 4 buku
        const member = new Member('Diana Prince', 'M004');
        const book1 = new Book('Book 1', 'Author A', 'ISBN-201');
        const book2 = new Book('Book 2', 'Author B', 'ISBN-202');
        const book3 = new Book('Book 3', 'Author C', 'ISBN-203');
        const book4 = new Book('Book 4', 'Author D', 'ISBN-204');

        // ACT - Pinjam 3 buku pertama
        member.borrowBook(book1);
        member.borrowBook(book2);
        member.borrowBook(book3);

        // ASSERT - Setelah 3 buku
        expect(member.borrowedBooks).toHaveLength(3);   // Ada 3 buku
        expect(member.canBorrow()).toBe(false);         // Tidak bisa pinjam lagi

        // ACT - Coba pinjam buku ke-4
        const result = member.borrowBook(book4);

        // ASSERT - Peminjaman ke-4 ditolak
        expect(result).toBe(false);                     // Gagal meminjam
        expect(member.borrowedBooks).toHaveLength(3);   // Tetap 3 buku
    });

    /**
     * TEST 10: returnBook() - Mengembalikan Buku
     * 
     * TUJUAN: Memastikan member bisa mengembalikan buku
     * EXPECTED BEHAVIOR:
     * - returnBook() return true
     * - Buku hilang dari daftar borrowedBooks
     */
    test('harus bisa mengembalikan buku yang dipinjam', () => {
        // ARRANGE - Pinjam buku
        const member = new Member('Eve Adams', 'M005');
        const book = new Book('Python Programming', 'Guido van Rossum', 'ISBN-301');
        member.borrowBook(book);

        // ACT - Kembalikan buku
        const result = member.returnBook(book.isbn);

        // ASSERT
        expect(result).toBe(true);                      // Pengembalian berhasil
        expect(member.borrowedBooks).toHaveLength(0);   // Daftar kosong lagi
    });

    /**
     * TEST 11: returnBook() - Buku Tidak Ada
     * 
     * TUJUAN: Memastikan returnBook() handle buku yang tidak dipinjam
     * EDGE CASE: Member coba return buku yang tidak ada di daftarnya
     */
    test('returnBook() gagal jika buku tidak ada dalam daftar pinjaman', () => {
        // ARRANGE
        const member = new Member('Frank Miller', 'M006');

        // ACT - Coba return buku yang tidak pernah dipinjam
        const result = member.returnBook('ISBN-999');

        // ASSERT
        expect(result).toBe(false);  // Gagal karena buku tidak ditemukan
    });

    /**
     * TEST 12: canBorrow() Setelah Return
     * 
     * TUJUAN: Memastikan member bisa pinjam lagi setelah return
     * SCENARIO: Pinjam 3 buku → return 1 → bisa pinjam lagi
     */
    test('canBorrow() harus true setelah mengembalikan buku', () => {
        // ARRANGE - Pinjam 3 buku (sampai limit)
        const member = new Member('Grace Hopper', 'M007');
        const book1 = new Book('Book A', 'Author', 'ISBN-401');
        const book2 = new Book('Book B', 'Author', 'ISBN-402');
        const book3 = new Book('Book C', 'Author', 'ISBN-403');

        member.borrowBook(book1);
        member.borrowBook(book2);
        member.borrowBook(book3);

        // ACT - Kembalikan 1 buku
        member.returnBook(book1.isbn);

        // ASSERT
        expect(member.canBorrow()).toBe(true);          // Bisa pinjam lagi
        expect(member.borrowedBooks).toHaveLength(2);   // Tersisa 2 buku
    });
});

// ============================================================================
// TEST SUITE 3: LIBRARY CLASS
// ============================================================================
/**
 * Test suite untuk Library class
 * 
 * YANG DITEST:
 * - Book management (add, remove, get)
 * - Member management (register, get)
 * - Borrow/Return operations (coordination logic)
 * - Search functionality
 * - Business rules enforcement
 */
describe('Library Class', () => {

    /**
     * TEST 13: Constructor
     * 
     * TUJUAN: Library baru harus kosong
     */
    test('library baru harus kosong', () => {
        // ACT
        const library = new Library();

        // ASSERT
        expect(library.getAllBooks()).toHaveLength(0);
        expect(library.getAllMembers()).toHaveLength(0);
    });

    // ========================================================================
    // BOOK MANAGEMENT TESTS
    // ========================================================================

    /**
     * TEST 14: addBook() - Menambah Buku
     * 
     * TUJUAN: Memastikan buku bisa ditambahkan ke library
     */
    test('harus bisa menambahkan buku ke library', () => {
        // ARRANGE
        const library = new Library();
        const book = new Book('The Pragmatic Programmer', 'Hunt & Thomas', 'ISBN-501');

        // ACT
        const result = library.addBook(book);

        // ASSERT
        expect(result).toBe(true);                      // Penambahan berhasil
        expect(library.getAllBooks()).toHaveLength(1);  // Ada 1 buku
        expect(library.getBook('ISBN-501')).toBe(book); // Buku bisa diambil
    });

    /**
     * TEST 15: addBook() - ISBN Duplicate
     * 
     * TUJUAN: Memastikan ISBN harus unik
     * BUSINESS RULE: Tidak boleh ada 2 buku dengan ISBN sama
     */
    test('tidak bisa menambahkan buku dengan ISBN yang sama', () => {
        // ARRANGE
        const library = new Library();
        const book1 = new Book('Book One', 'Author', 'ISBN-502');
        const book2 = new Book('Book Two', 'Author', 'ISBN-502'); // ISBN sama!

        // ACT
        library.addBook(book1);
        const result = library.addBook(book2);

        // ASSERT
        expect(result).toBe(false);                     // Penambahan ditolak
        expect(library.getAllBooks()).toHaveLength(1);  // Tetap 1 buku
    });

    /**
     * TEST 16: removeBook()
     * 
     * TUJUAN: Memastikan buku bisa dihapus
     */
    test('harus bisa menghapus buku dari library', () => {
        // ARRANGE
        const library = new Library();
        const book = new Book('Temporary Book', 'Author', 'ISBN-503');
        library.addBook(book);

        // ACT
        const result = library.removeBook('ISBN-503');

        // ASSERT
        expect(result).toBe(true);                      // Penghapusan berhasil
        expect(library.getAllBooks()).toHaveLength(0);  // Library kosong
    });

    /**
     * TEST 17: removeBook() - Not Found
     * 
     * TUJUAN: Handle penghapusan buku yang tidak ada
     */
    test('removeBook() gagal jika ISBN tidak ditemukan', () => {
        // ARRANGE
        const library = new Library();

        // ACT
        const result = library.removeBook('ISBN-999');

        // ASSERT
        expect(result).toBe(false);  // Gagal karena tidak ada
    });

    // ========================================================================
    // MEMBER MANAGEMENT TESTS
    // ========================================================================

    /**
     * TEST 18: registerMember()
     * 
     * TUJUAN: Memastikan member bisa didaftarkan
     */
    test('harus bisa mendaftarkan member baru', () => {
        // ARRANGE
        const library = new Library();
        const member = new Member('Helen Keller', 'M101');

        // ACT
        const result = library.registerMember(member);

        // ASSERT
        expect(result).toBe(true);
        expect(library.getAllMembers()).toHaveLength(1);
        expect(library.getMember('M101')).toBe(member);
    });

    /**
     * TEST 19: registerMember() - Duplicate ID
     * 
     * TUJUAN: Memastikan Member ID harus unik
     */
    test('tidak bisa mendaftarkan member dengan ID yang sama', () => {
        // ARRANGE
        const library = new Library();
        const member1 = new Member('Ivan Petrov', 'M102');
        const member2 = new Member('Jane Doe', 'M102'); // ID sama!

        // ACT
        library.registerMember(member1);
        const result = library.registerMember(member2);

        // ASSERT
        expect(result).toBe(false);
        expect(library.getAllMembers()).toHaveLength(1);
    });

    // ========================================================================
    // BORROW/RETURN OPERATIONS TESTS - CRITICAL BUSINESS LOGIC
    // ========================================================================

    /**
     * TEST 20: borrowBook() - Happy Path
     * 
     * TUJUAN: Test skenario normal peminjaman
     * SCENARIO: Member dan buku ada, buku available → berhasil
     * 
     * INI ADALAH INTEGRATION TEST:
     * - Melibatkan Library, Book, dan Member
     * - Test koordinasi antar objects
     */
    test('borrowBook() berhasil dalam kondisi normal', () => {
        // ARRANGE - Setup library, book, dan member
        const library = new Library();
        const book = new Book('Eloquent JavaScript', 'Marijn Haverbeke', 'ISBN-601');
        const member = new Member('Kevin Hart', 'M201');

        library.addBook(book);
        library.registerMember(member);

        // ACT - Pinjam buku
        const result = library.borrowBook('M201', 'ISBN-601');

        // ASSERT - Verifikasi semua state changes
        expect(result.success).toBe(true);              // Operasi berhasil
        expect(result.message).toContain('Berhasil');   // Message benar
        expect(book.isAvailable).toBe(false);           // Buku jadi tidak available
        expect(member.borrowedBooks).toHaveLength(1);   // Member punya 1 buku
    });

    /**
     * TEST 21: borrowBook() - Member Not Found
     * 
     * TUJUAN: Handle member yang tidak terdaftar
     * EXPECTED: Operasi gagal dengan message yang jelas
     */
    test('borrowBook() gagal jika member tidak terdaftar', () => {
        // ARRANGE
        const library = new Library();
        const book = new Book('Book', 'Author', 'ISBN-602');
        library.addBook(book);

        // ACT - Coba pinjam dengan member tidak terdaftar
        const result = library.borrowBook('M999', 'ISBN-602');

        // ASSERT
        expect(result.success).toBe(false);
        expect(result.message).toContain('tidak ditemukan');
    });

    /**
     * TEST 22: borrowBook() - Book Not Found
     * 
     * TUJUAN: Handle buku yang tidak ada di library
     */
    test('borrowBook() gagal jika buku tidak ada', () => {
        // ARRANGE
        const library = new Library();
        const member = new Member('Laura Palmer', 'M202');
        library.registerMember(member);

        // ACT - Coba pinjam buku yang tidak ada
        const result = library.borrowBook('M202', 'ISBN-999');

        // ASSERT
        expect(result.success).toBe(false);
        expect(result.message).toContain('tidak ditemukan di perpustakaan');
    });

    /**
     * TEST 23: borrowBook() - Book Already Borrowed
     * 
     * TUJUAN: Test enforcement rule "satu buku satu peminjam"
     * SCENARIO: Member A pinjam → Member B coba pinjam → ditolak
     */
    test('borrowBook() gagal jika buku sedang dipinjam', () => {
        // ARRANGE - Setup 2 members, 1 book
        const library = new Library();
        const book = new Book('Shared Book', 'Author', 'ISBN-603');
        const member1 = new Member('Michael Scott', 'M203');
        const member2 = new Member('Dwight Schrute', 'M204');

        library.addBook(book);
        library.registerMember(member1);
        library.registerMember(member2);

        // ACT - Member 1 pinjam
        library.borrowBook('M203', 'ISBN-603');

        // ACT - Member 2 coba pinjam buku yang sama
        const result = library.borrowBook('M204', 'ISBN-603');

        // ASSERT
        expect(result.success).toBe(false);
        expect(result.message).toContain('sedang dipinjam');
    });

    /**
     * TEST 24: borrowBook() - Member Reached Limit
     * 
     * TUJUAN: Test enforcement limit 3 buku per member
     * SCENARIO: Member pinjam 3 buku → coba pinjam ke-4 → ditolak
     */
    test('borrowBook() gagal jika member sudah pinjam 3 buku', () => {
        // ARRANGE - Setup library dengan 4 buku dan 1 member
        const library = new Library();
        const member = new Member('Nancy Drew', 'M205');
        const books = [
            new Book('Book 1', 'A', 'ISBN-701'),
            new Book('Book 2', 'B', 'ISBN-702'),
            new Book('Book 3', 'C', 'ISBN-703'),
            new Book('Book 4', 'D', 'ISBN-704'),
        ];

        library.registerMember(member);
        books.forEach(book => library.addBook(book));

        // ACT - Pinjam 3 buku
        library.borrowBook('M205', 'ISBN-701');
        library.borrowBook('M205', 'ISBN-702');
        library.borrowBook('M205', 'ISBN-703');

        // ACT - Coba pinjam buku ke-4
        const result = library.borrowBook('M205', 'ISBN-704');

        // ASSERT
        expect(result.success).toBe(false);
        expect(result.message).toContain('batas maksimal');
    });

    /**
     * TEST 25: returnBook() - Happy Path
     * 
     * TUJUAN: Test pengembalian buku normal
     */
    test('returnBook() berhasil dalam kondisi normal', () => {
        // ARRANGE - Pinjam buku dulu
        const library = new Library();
        const book = new Book('Return Test Book', 'Author', 'ISBN-801');
        const member = new Member('Oscar Wilde', 'M301');

        library.addBook(book);
        library.registerMember(member);
        library.borrowBook('M301', 'ISBN-801');

        // ACT - Kembalikan buku
        const result = library.returnBook('M301', 'ISBN-801');

        // ASSERT - Verifikasi state changes
        expect(result.success).toBe(true);
        expect(result.message).toContain('Berhasil');
        expect(book.isAvailable).toBe(true);            // Buku available lagi
        expect(member.borrowedBooks).toHaveLength(0);   // Member tidak punya buku
    });

    /**
     * TEST 26: returnBook() - Book Not Borrowed
     * 
     * TUJUAN: Handle return buku yang tidak dipinjam member
     */
    test('returnBook() gagal jika buku tidak ada di daftar pinjaman', () => {
        // ARRANGE
        const library = new Library();
        const book = new Book('Book', 'Author', 'ISBN-802');
        const member = new Member('Peter Parker', 'M302');

        library.addBook(book);
        library.registerMember(member);
        // Tidak pinjam buku

        // ACT - Coba return
        const result = library.returnBook('M302', 'ISBN-802');

        // ASSERT
        expect(result.success).toBe(false);
        expect(result.message).toContain('tidak ditemukan dalam daftar pinjaman');
    });

    // ========================================================================
    // SEARCH FUNCTIONALITY TESTS
    // ========================================================================

    /**
     * TEST 27: searchByTitle() - Found
     * 
     * TUJUAN: Test pencarian buku by title
     * FITUR: Case-insensitive, partial match
     */
    test('searchByTitle() harus menemukan buku berdasarkan judul', () => {
        // ARRANGE - Tambahkan beberapa buku
        const library = new Library();
        library.addBook(new Book('Learning TypeScript', 'Author A', 'ISBN-901'));
        library.addBook(new Book('Mastering TypeScript', 'Author B', 'ISBN-902'));
        library.addBook(new Book('Python Basics', 'Author C', 'ISBN-903'));

        // ACT - Search "typescript" (lowercase)
        const results = library.searchByTitle('typescript');

        // ASSERT
        expect(results).toHaveLength(2);  // Menemukan 2 buku dengan "TypeScript"
        expect(results[0].title).toContain('TypeScript');
        expect(results[1].title).toContain('TypeScript');
    });

    /**
     * TEST 28: searchByTitle() - Not Found
     * 
     * TUJUAN: Handle search yang tidak menemukan hasil
     */
    test('searchByTitle() return array kosong jika tidak ada hasil', () => {
        // ARRANGE
        const library = new Library();
        library.addBook(new Book('Book', 'Author', 'ISBN-904'));

        // ACT
        const results = library.searchByTitle('nonexistent');

        // ASSERT
        expect(results).toHaveLength(0);  // Tidak ada hasil
    });

    /**
     * TEST 29: searchByAuthor() - Found
     * 
     * TUJUAN: Test pencarian by author
     * FITUR: Case-insensitive, partial match
     */
    test('searchByAuthor() harus menemukan buku berdasarkan pengarang', () => {
        // ARRANGE
        const library = new Library();
        library.addBook(new Book('Book A', 'Robert Martin', 'ISBN-911'));
        library.addBook(new Book('Book B', 'Robert Smith', 'ISBN-912'));
        library.addBook(new Book('Book C', 'John Doe', 'ISBN-913'));

        // ACT - Search "robert"
        const results = library.searchByAuthor('robert');

        // ASSERT
        expect(results).toHaveLength(2);  // 2 buku dengan "Robert"
    });

    /**
     * TEST 30: searchByAuthor() - Not Found
     */
    test('searchByAuthor() return array kosong jika tidak ada hasil', () => {
        // ARRANGE
        const library = new Library();
        library.addBook(new Book('Book', 'Author', 'ISBN-914'));

        // ACT
        const results = library.searchByAuthor('nobody');

        // ASSERT
        expect(results).toHaveLength(0);
    });
});

/**
 * ============================================================================
 * TESTING SUMMARY
 * ============================================================================
 * 
 * TOTAL TESTS: 30 test cases
 * 
 * COVERAGE BREAKDOWN:
 * 1. Book Class: 5 tests
 *    - Constructor, getters, borrow, return, getInfo
 * 
 * 2. Member Class: 7 tests
 *    - Constructor, canBorrow, borrowBook, returnBook, limit enforcement
 * 
 * 3. Library Class: 18 tests
 *    - Book management: 4 tests
 *    - Member management: 2 tests
 *    - Borrow operations: 5 tests (integration)
 *    - Return operations: 2 tests (integration)
 *    - Search: 4 tests
 * 
 * TESTING STRATEGY YANG DIGUNAKAN:
 * 
 * 1. AAA PATTERN (Arrange-Act-Assert)
 *    - Arrange: Setup test data dan prerequisites
 *    - Act: Eksekusi method yang ditest
 *    - Assert: Verifikasi hasil sesuai expected
 * 
 * 2. UNIT TESTING
 *    - Test setiap class secara isolated
 *    - Focus pada behavior spesifik
 * 
 * 3. INTEGRATION TESTING
 *    - Test Library class yang coordinate Book dan Member
 *    - Verifikasi interaksi antar objects
 * 
 * 4. EDGE CASE TESTING
 *    - Duplicate ISBN/ID
 *    - Not found scenarios
 *    - Limit enforcement
 *    - Invalid operations
 * 
 * 5. DESCRIPTIVE TEST NAMES
 *    - Setiap test name menjelaskan apa yang ditest
 *    - Format: "harus [expected behavior] [kondisi]"
 * 
 * CARA MENJALANKAN TESTS:
 * 
 * 1. Run all tests:
 *    npm test
 * 
 * 2. Run with coverage:
 *    npm run test:coverage
 * 
 * 3. Run in watch mode:
 *    npm run test:watch
 * 
 * EXPECTED OUTPUT:
 * - Semua 30 tests harus PASS
 * - Coverage harus 100% untuk semua classes
 * 
 * ============================================================================
 */
