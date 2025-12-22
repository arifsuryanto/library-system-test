/**
 * ============================================================================
 * LIBRARY BORROWING SYSTEM - TYPESCRIPT IMPLEMENTATION
 * ============================================================================
 * 
 * System ini mendemonstrasikan prinsip-prinsip OOP:
 * 1. ENCAPSULATION - Data private (#) dengan akses melalui method public
 * 2. ABSTRACTION - Interface sederhana yang menyembunyikan detail implementasi
 * 3. SINGLE RESPONSIBILITY - Setiap class punya satu tanggung jawab spesifik
 * 4. COMPOSITION - Library tersusun dari Book dan Member objects
 */

// ============================================================================
// CLASS 1: BOOK
// ============================================================================
/**
 * Class Book merepresentasikan sebuah buku dalam perpustakaan
 * 
 * PRINSIP OOP YANG DIGUNAKAN:
 * - ENCAPSULATION: Semua properties adalah private (#)
 * - SINGLE RESPONSIBILITY: Hanya mengatur data dan status buku
 */
export class Book {
    // Private fields - hanya bisa diakses dari dalam class ini
    // Menggunakan # untuk true private fields (ES2022+)
    #title: string;      // Judul buku
    #author: string;     // Nama pengarang
    #isbn: string;       // International Standard Book Number (ID unik)
    #isAvailable: boolean; // Status ketersediaan (true = tersedia, false = dipinjam)

    /**
     * Constructor - dipanggil saat membuat object Book baru
     * @param title - Judul buku
     * @param author - Nama pengarang
     * @param isbn - ISBN sebagai identifier unik
     */
    constructor(title: string, author: string, isbn: string) {
        this.#title = title;           // Inisialisasi judul
        this.#author = author;         // Inisialisasi pengarang
        this.#isbn = isbn;             // Inisialisasi ISBN
        this.#isAvailable = true;      // Default: buku tersedia saat pertama dibuat
    }

    /**
     * GETTER METHODS - untuk mengakses private fields
     * Ini adalah implementasi ENCAPSULATION: akses read-only ke data private
     */

    // Mengambil judul buku
    get title(): string {
        return this.#title;
    }

    // Mengambil nama pengarang
    get author(): string {
        return this.#author;
    }

    // Mengambil ISBN
    get isbn(): string {
        return this.#isbn;
    }

    // Mengecek apakah buku tersedia
    get isAvailable(): boolean {
        return this.#isAvailable;
    }

    /**
     * Method untuk meminjam buku
     * @returns true jika berhasil, false jika buku sudah dipinjam
     * 
     * LOGIC:
     * - Cek apakah buku tersedia
     * - Jika ya: ubah status jadi tidak tersedia dan return true
     * - Jika tidak: return false (gagal meminjam)
     */
    borrow(): boolean {
        // Guard clause - cek kondisi gagal terlebih dahulu
        if (!this.#isAvailable) {
            return false; // Buku sudah dipinjam, tidak bisa dipinjam lagi
        }

        // Buku tersedia, ubah status dan return success
        this.#isAvailable = false;
        return true;
    }

    /**
     * Method untuk mengembalikan buku
     * 
     * LOGIC:
     * - Kembalikan status buku menjadi tersedia
     * - Tidak perlu cek kondisi karena pengembalian selalu bisa dilakukan
     */
    returnBook(): void {
        this.#isAvailable = true; // Set status kembali tersedia
    }

    /**
     * Method untuk mendapatkan informasi lengkap buku
     * @returns Object berisi semua informasi buku
     * 
     * KEGUNAAN: Untuk display atau logging
     */
    getInfo(): { title: string; author: string; isbn: string; isAvailable: boolean } {
        return {
            title: this.#title,
            author: this.#author,
            isbn: this.#isbn,
            isAvailable: this.#isAvailable
        };
    }
}

// ============================================================================
// CLASS 2: MEMBER
// ============================================================================
/**
 * Class Member merepresentasikan anggota perpustakaan
 * 
 * PRINSIP OOP YANG DIGUNAKAN:
 * - ENCAPSULATION: Private fields dengan public methods
 * - SINGLE RESPONSIBILITY: Mengatur data member dan buku yang dipinjam
 */
export class Member {
    // Private fields
    #name: string;           // Nama member
    #memberId: string;       // ID unik member
    #borrowedBooks: Map<string, Book>; // Map: ISBN -> Book object yang dipinjam

    /**
     * Konstanta untuk batas maksimal peminjaman
     * Menggunakan static readonly untuk nilai yang tidak berubah
     */
    static readonly MAX_BORROWED_BOOKS = 3;

    /**
     * Constructor - membuat member baru
     * @param name - Nama member
     * @param memberId - ID unik member
     */
    constructor(name: string, memberId: string) {
        this.#name = name;               // Inisialisasi nama
        this.#memberId = memberId;       // Inisialisasi ID
        this.#borrowedBooks = new Map(); // Inisialisasi Map kosong untuk menyimpan buku
    }

    /**
     * GETTER METHODS
     */

    get name(): string {
        return this.#name;
    }

    get memberId(): string {
        return this.#memberId;
    }

    /**
     * Mendapatkan array berisi semua buku yang sedang dipinjam
     * @returns Array of Book objects
     * 
     * IMPLEMENTASI: Convert Map values ke Array menggunakan Array.from()
     */
    get borrowedBooks(): Book[] {
        return Array.from(this.#borrowedBooks.values());
    }

    /**
     * Mengecek apakah member bisa meminjam buku lagi
     * @returns true jika masih bisa meminjam, false jika sudah mencapai limit
     * 
     * BUSINESS RULE: Member maksimal meminjam 3 buku
     */
    canBorrow(): boolean {
        return this.#borrowedBooks.size < Member.MAX_BORROWED_BOOKS;
    }

    /**
     * Method untuk meminjam buku
     * @param book - Book object yang akan dipinjam
     * @returns true jika berhasil, false jika gagal
     * 
     * LOGIC:
     * 1. Cek apakah member sudah mencapai limit
     * 2. Cek apakah buku sudah ada dalam daftar pinjaman (double borrow prevention)
     * 3. Tambahkan buku ke Map dengan ISBN sebagai key
     */
    borrowBook(book: Book): boolean {
        // Guard clause 1: Cek limit peminjaman
        if (!this.canBorrow()) {
            return false; // Sudah mencapai batas maksimal
        }

        // Guard clause 2: Cek apakah buku sudah dipinjam oleh member ini
        if (this.#borrowedBooks.has(book.isbn)) {
            return false; // Buku sudah ada dalam daftar pinjaman
        }

        // Tambahkan buku ke Map (ISBN sebagai key untuk lookup cepat)
        this.#borrowedBooks.set(book.isbn, book);
        return true; // Berhasil meminjam
    }

    /**
     * Method untuk mengembalikan buku
     * @param isbn - ISBN buku yang akan dikembalikan
     * @returns true jika berhasil, false jika buku tidak ditemukan
     * 
     * LOGIC:
     * 1. Cek apakah buku ada dalam daftar pinjaman
     * 2. Jika ada: hapus dari Map dan return true
     * 3. Jika tidak: return false
     */
    returnBook(isbn: string): boolean {
        // Cek apakah buku ada dalam daftar pinjaman
        if (!this.#borrowedBooks.has(isbn)) {
            return false; // Buku tidak ditemukan dalam daftar pinjaman
        }

        // Hapus buku dari Map
        this.#borrowedBooks.delete(isbn);
        return true; // Berhasil mengembalikan
    }
}

// ============================================================================
// CLASS 3: LIBRARY
// ============================================================================
/**
 * Class Library adalah orchestrator utama sistem
 * 
 * PRINSIP OOP YANG DIGUNAKAN:
 * - COMPOSITION: Library terdiri dari kumpulan Book dan Member objects
 * - ENCAPSULATION: Private collections dengan public methods
 * - ABSTRACTION: Interface sederhana untuk operasi kompleks
 * - SINGLE RESPONSIBILITY: Mengkoordinasikan interaksi antar Book dan Member
 */
export class Library {
    // Private fields - collections untuk menyimpan data
    #books: Map<string, Book>;       // Map: ISBN -> Book object
    #members: Map<string, Member>;   // Map: MemberID -> Member object

    /**
     * Constructor - membuat Library baru
     * Inisialisasi dengan collections kosong
     */
    constructor() {
        this.#books = new Map();    // Inisialisasi Map kosong untuk books
        this.#members = new Map();  // Inisialisasi Map kosong untuk members
    }

    // ========================================================================
    // BOOK MANAGEMENT METHODS
    // ========================================================================

    /**
     * Menambahkan buku baru ke perpustakaan
     * @param book - Book object yang akan ditambahkan
     * @returns true jika berhasil, false jika ISBN sudah ada
     * 
     * BUSINESS RULE: ISBN harus unik (tidak boleh duplikat)
     */
    addBook(book: Book): boolean {
        // Guard clause: Cek apakah ISBN sudah ada
        if (this.#books.has(book.isbn)) {
            return false; // ISBN sudah terdaftar, tolak penambahan
        }

        // Tambahkan buku ke Map dengan ISBN sebagai key
        this.#books.set(book.isbn, book);
        return true; // Berhasil menambahkan
    }

    /**
     * Menghapus buku dari perpustakaan
     * @param isbn - ISBN buku yang akan dihapus
     * @returns true jika berhasil, false jika buku tidak ditemukan
     * 
     * NOTE: Method ini tidak mengecek apakah buku sedang dipinjam
     * Untuk production, mungkin perlu tambahan validasi
     */
    removeBook(isbn: string): boolean {
        // Delete method mengembalikan true jika berhasil, false jika key tidak ada
        return this.#books.delete(isbn);
    }

    /**
     * Mendapatkan buku berdasarkan ISBN
     * @param isbn - ISBN buku yang dicari
     * @returns Book object atau undefined jika tidak ditemukan
     */
    getBook(isbn: string): Book | undefined {
        return this.#books.get(isbn);
    }

    /**
     * Mendapatkan semua buku dalam perpustakaan
     * @returns Array of Book objects
     */
    getAllBooks(): Book[] {
        return Array.from(this.#books.values());
    }

    // ========================================================================
    // MEMBER MANAGEMENT METHODS
    // ========================================================================

    /**
     * Mendaftarkan member baru ke perpustakaan
     * @param member - Member object yang akan didaftarkan
     * @returns true jika berhasil, false jika ID sudah ada
     * 
     * BUSINESS RULE: Member ID harus unik
     */
    registerMember(member: Member): boolean {
        // Guard clause: Cek apakah Member ID sudah ada
        if (this.#members.has(member.memberId)) {
            return false; // Member ID sudah terdaftar
        }

        // Tambahkan member ke Map dengan memberId sebagai key
        this.#members.set(member.memberId, member);
        return true; // Berhasil mendaftarkan
    }

    /**
     * Mendapatkan member berdasarkan ID
     * @param memberId - ID member yang dicari
     * @returns Member object atau undefined jika tidak ditemukan
     */
    getMember(memberId: string): Member | undefined {
        return this.#members.get(memberId);
    }

    /**
     * Mendapatkan semua member yang terdaftar
     * @returns Array of Member objects
     */
    getAllMembers(): Member[] {
        return Array.from(this.#members.values());
    }

    // ========================================================================
    // BORROWING OPERATIONS - CORE BUSINESS LOGIC
    // ========================================================================

    /**
     * Method untuk meminjam buku - KOORDINASI ANTARA BOOK DAN MEMBER
     * @param memberId - ID member yang meminjam
     * @param isbn - ISBN buku yang dipinjam
     * @returns Object berisi success status dan message
     * 
     * BUSINESS RULES:
     * 1. Member harus terdaftar
     * 2. Buku harus ada di perpustakaan
     * 3. Buku harus tersedia (tidak sedang dipinjam)
     * 4. Member belum mencapai limit peminjaman
     * 
     * INI ADALAH CONTOH ABSTRACTION:
     * Method ini menyembunyikan kompleksitas koordinasi antar objects
     */
    borrowBook(memberId: string, isbn: string): { success: boolean; message: string } {
        // Step 1: Validasi member exists
        const member = this.#members.get(memberId);
        if (!member) {
            return {
                success: false,
                message: `Member dengan ID ${memberId} tidak ditemukan`
            };
        }

        // Step 2: Validasi book exists
        const book = this.#books.get(isbn);
        if (!book) {
            return {
                success: false,
                message: `Buku dengan ISBN ${isbn} tidak ditemukan di perpustakaan`
            };
        }

        // Step 3: Cek apakah buku tersedia
        if (!book.isAvailable) {
            return {
                success: false,
                message: `Buku "${book.title}" sedang dipinjam oleh member lain`
            };
        }

        // Step 4: Cek apakah member bisa meminjam (belum mencapai limit)
        if (!member.canBorrow()) {
            return {
                success: false,
                message: `Member sudah mencapai batas maksimal peminjaman (${Member.MAX_BORROWED_BOOKS} buku)`
            };
        }

        // Step 5: Eksekusi peminjaman
        // a. Update status buku
        const bookBorrowed = book.borrow();
        if (!bookBorrowed) {
            // Safety check - seharusnya tidak terjadi karena sudah dicek di step 3
            return {
                success: false,
                message: 'Gagal meminjam buku (unexpected error)'
            };
        }

        // b. Update daftar pinjaman member
        const memberBorrowed = member.borrowBook(book);
        if (!memberBorrowed) {
            // Rollback: kembalikan status buku jika gagal
            book.returnBook();
            return {
                success: false,
                message: 'Gagal menambahkan buku ke daftar pinjaman member'
            };
        }

        // Success! Peminjaman berhasil
        return {
            success: true,
            message: `Berhasil meminjam "${book.title}" untuk member ${member.name}`
        };
    }

    /**
     * Method untuk mengembalikan buku - KOORDINASI ANTARA BOOK DAN MEMBER
     * @param memberId - ID member yang mengembalikan
     * @param isbn - ISBN buku yang dikembalikan
     * @returns Object berisi success status dan message
     * 
     * BUSINESS RULES:
     * 1. Member harus terdaftar
     * 2. Buku harus ada di perpustakaan
     * 3. Buku harus ada dalam daftar pinjaman member
     */
    returnBook(memberId: string, isbn: string): { success: boolean; message: string } {
        // Step 1: Validasi member exists
        const member = this.#members.get(memberId);
        if (!member) {
            return {
                success: false,
                message: `Member dengan ID ${memberId} tidak ditemukan`
            };
        }

        // Step 2: Validasi book exists
        const book = this.#books.get(isbn);
        if (!book) {
            return {
                success: false,
                message: `Buku dengan ISBN ${isbn} tidak ditemukan di perpustakaan`
            };
        }

        // Step 3: Eksekusi pengembalian
        // a. Hapus dari daftar pinjaman member
        const memberReturned = member.returnBook(isbn);
        if (!memberReturned) {
            return {
                success: false,
                message: `Buku tidak ditemukan dalam daftar pinjaman member`
            };
        }

        // b. Update status buku menjadi tersedia
        book.returnBook();

        // Success! Pengembalian berhasil
        return {
            success: true,
            message: `Berhasil mengembalikan "${book.title}" dari member ${member.name}`
        };
    }

    // ========================================================================
    // SEARCH METHODS
    // ========================================================================

    /**
     * Mencari buku berdasarkan judul (case-insensitive, partial match)
     * @param title - Kata kunci judul yang dicari
     * @returns Array of Book objects yang judulnya mengandung kata kunci
     * 
     * IMPLEMENTASI:
     * - Filter semua buku
     * - Convert judul ke lowercase untuk case-insensitive search
     * - Cek apakah judul mengandung kata kunci (partial match)
     */
    searchByTitle(title: string): Book[] {
        const searchTerm = title.toLowerCase(); // Convert ke lowercase

        return this.getAllBooks().filter(book =>
            // Cek apakah judul buku mengandung search term
            book.title.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * Mencari buku berdasarkan pengarang (case-insensitive, partial match)
     * @param author - Kata kunci nama pengarang yang dicari
     * @returns Array of Book objects yang pengarangnya mengandung kata kunci
     * 
     * LOGIC: Sama seperti searchByTitle tapi untuk field author
     */
    searchByAuthor(author: string): Book[] {
        const searchTerm = author.toLowerCase(); // Convert ke lowercase

        return this.getAllBooks().filter(book =>
            // Cek apakah nama pengarang mengandung search term
            book.author.toLowerCase().includes(searchTerm)
        );
    }
}

/**
 * ============================================================================
 * SUMMARY - PRINSIP OOP YANG DIIMPLEMENTASIKAN
 * ============================================================================
 * 
 * 1. ENCAPSULATION (Enkapsulasi)
 *    - Semua properties menggunakan private fields (#)
 *    - Akses data melalui getter methods dan public methods
 *    - Contoh: #title, #isAvailable hanya bisa diubah lewat method borrow()
 * 
 * 2. ABSTRACTION (Abstraksi)
 *    - Interface sederhana untuk operasi kompleks
 *    - Contoh: borrowBook() menyembunyikan koordinasi antara Book dan Member
 *    - User tidak perlu tahu detail implementasi internal
 * 
 * 3. SINGLE RESPONSIBILITY (Tanggung Jawab Tunggal)
 *    - Book: hanya mengatur data dan status buku
 *    - Member: hanya mengatur data member dan daftar pinjaman
 *    - Library: hanya mengkoordinasikan operasi antar objects
 * 
 * 4. COMPOSITION (Komposisi)
 *    - Library composed dari kumpulan Book dan Member objects
 *    - Menggunakan Map untuk efficient lookup dan relationship management
 * 
 * 5. TYPE SAFETY (Keamanan Tipe)
 *    - TypeScript strict mode memastikan tipe data konsisten
 *    - Mencegah error di runtime dengan type checking di compile time
 * 
 * ============================================================================
 */
