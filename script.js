// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize components
    initEibrary();
});

function initEibrary() {
    // DOM Elements
    const themeToggle = document.getElementById('themeToggle');
    const fontSizeToggle = document.getElementById('fontSizeToggle');
    const backToTop = document.getElementById('backToTop');
    const searchInput = document.getElementById('searchInput');
    const featuredBooks = document.getElementById('featuredBooks');
    const audioGuideBtn = document.getElementById('audioGuideBtn');
    const bookModal = new bootstrap.Modal(document.getElementById('bookModal'));
    const bookModalBody = document.getElementById('bookModalBody');
    const readBookBtn = document.getElementById('readBookBtn');
    
    // Reader Interface Elements
    const prevPage = document.getElementById('prevPage');
    const nextPage = document.getElementById('nextPage');
    const currentPage = document.getElementById('currentPage');
    const increaseFont = document.getElementById('increaseFont');
    const decreaseFont = document.getElementById('decreaseFont');
    const toggleContrast = document.getElementById('toggleContrast');
    const readAloud = document.getElementById('readAloud');
    const readerContent = document.getElementById('readerContent');
    
    // Sample Book Data
    const books = [
        {
            id: 1,
            title: "The Future of Digital Reading",
            author: "Alex Johnson",
            category: "Technology",
            pages: 320,
            rating: 4.5,
            description: "Explore how digital transformation is changing reading habits and library systems.",
            coverColor: "bg-primary",
            icon: "fa-laptop-code"
        },
        {
            id: 2,
            title: "Human-Computer Interaction",
            author: "Dr. Sarah Miller",
            category: "Science",
            pages: 450,
            rating: 4.8,
            description: "Comprehensive guide to HCI principles and their application in digital interfaces.",
            coverColor: "bg-success",
            icon: "fa-user-cog"
        },
        {
            id: 3,
            title: "Accessibility in Web Design",
            author: "Michael Chen",
            category: "Technology",
            pages: 280,
            rating: 4.7,
            description: "Learn how to create inclusive web experiences for all users.",
            coverColor: "bg-warning",
            icon: "fa-universal-access"
        },
        {
            id: 4,
            title: "Digital Library Management",
            author: "Emma Wilson",
            category: "Literature",
            pages: 380,
            rating: 4.4,
            description: "Best practices for managing digital collections and user experiences.",
            coverColor: "bg-info",
            icon: "fa-book-reader"
        }
    ];
    
    // Reader Pages
    const readerPages = [
        "Welcome to the future of reading. This demo shows how our e-library presents content in a clean, accessible format.",
        "You can adjust text size, contrast, and even use text-to-speech for an enhanced reading experience. Our platform supports multiple reading modes to reduce eye strain.",
        "The interface is fully responsive, meaning you can enjoy your books on any device - from smartphones to desktop computers.",
        "Accessibility features include screen reader compatibility, keyboard navigation, high contrast modes, and text resizing without breaking layout.",
        "We follow WCAG 2.1 guidelines to ensure our platform is accessible to everyone, regardless of ability or disability."
    ];
    
    let currentReaderPage = 0;
    let isDarkMode = false;
    let fontSizeLevel = 1;
    let isHighContrast = false;
    
    // Initialize Featured Books
    renderFeaturedBooks();
    
    // Event Listeners
    
    // Theme Toggle
    themeToggle.addEventListener('click', function() {
        isDarkMode = !isDarkMode;
        document.body.classList.toggle('bg-dark', isDarkMode);
        document.body.classList.toggle('text-white', isDarkMode);
        themeToggle.innerHTML = isDarkMode ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
        themeToggle.setAttribute('aria-label', 
            isDarkMode ? 'Switch to light mode' : 'Switch to dark mode');
    });
    
    // Font Size Toggle
    fontSizeToggle.addEventListener('click', function() {
        fontSizeLevel = (fontSizeLevel % 3) + 1;
        document.body.classList.remove('large-text', 'larger-text');
        
        if (fontSizeLevel === 2) {
            document.body.classList.add('large-text');
        } else if (fontSizeLevel === 3) {
            document.body.classList.add('larger-text');
        }
        
        // Update aria-label
        const sizes = ['Normal text size', 'Large text', 'Larger text'];
        fontSizeToggle.setAttribute('aria-label', sizes[fontSizeLevel - 1]);
    });
    
    // Back to Top
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Search Functionality
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 2) {
            searchBooks(searchTerm);
        }
    });
    
    // Audio Guide
    audioGuideBtn.addEventListener('click', function() {
        if ('speechSynthesis' in window) {
            const speech = new SpeechSynthesisUtterance();
            speech.text = "Welcome to E Library. This is an accessible digital library platform. Use the navigation menu to browse categories. Press Tab to navigate through interactive elements.";
            speech.rate = 1;
            speech.pitch = 1;
            speech.volume = 1;
            window.speechSynthesis.speak(speech);
        } else {
            alert("Text-to-speech is not supported in your browser.");
        }
    });
    
    // Reader Navigation
    prevPage.addEventListener('click', function() {
        if (currentReaderPage > 0) {
            currentReaderPage--;
            updateReaderPage();
        }
    });
    
    nextPage.addEventListener('click', function() {
        if (currentReaderPage < readerPages.length - 1) {
            currentReaderPage++;
            updateReaderPage();
        }
    });
    
    // Font Size Controls
    increaseFont.addEventListener('click', function() {
        const currentSize = parseFloat(window.getComputedStyle(readerContent).fontSize);
        readerContent.style.fontSize = (currentSize + 2) + 'px';
    });
    
    decreaseFont.addEventListener('click', function() {
        const currentSize = parseFloat(window.getComputedStyle(readerContent).fontSize);
        if (currentSize > 14) {
            readerContent.style.fontSize = (currentSize - 2) + 'px';
        }
    });
    
    // Contrast Toggle
    toggleContrast.addEventListener('click', function() {
        isHighContrast = !isHighContrast;
        document.body.classList.toggle('high-contrast', isHighContrast);
        toggleContrast.setAttribute('aria-label', 
            isHighContrast ? 'Switch to normal contrast' : 'Switch to high contrast');
    });
    
    // Read Aloud
    readAloud.addEventListener('click', function() {
        if ('speechSynthesis' in window) {
            const speech = new SpeechSynthesisUtterance();
            speech.text = readerContent.textContent;
            speech.rate = 1;
            speech.pitch = 1;
            speech.volume = 1;
            window.speechSynthesis.speak(speech);
        } else {
            alert("Text-to-speech is not supported in your browser.");
        }
    });
    
    // Category Cards Interaction
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('h3').textContent;
            filterBooksByCategory(category);
        });
        
        // Keyboard support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const category = this.querySelector('h3').textContent;
                filterBooksByCategory(category);
            }
        });
    });
    
    // Functions
    
    function renderFeaturedBooks() {
        featuredBooks.innerHTML = '';
        
        books.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'col-md-3 col-sm-6';
            bookCard.innerHTML = `
                <div class="book-card card h-100" data-book-id="${book.id}" role="button" tabindex="0">
                    <div class="book-cover ${book.coverColor} text-white text-center py-4">
                        <i class="fas ${book.icon} fa-4x"></i>
                    </div>
                    <div class="card-body">
                        <h5 class="card-title">${book.title}</h5>
                        <p class="card-text text-muted">by ${book.author}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-primary">${book.category}</span>
                            <span class="text-warning">
                                <i class="fas fa-star"></i> ${book.rating}
                            </span>
                        </div>
                    </div>
                    <div class="card-footer bg-transparent">
                        <button class="btn btn-sm btn-outline-primary w-100 preview-book" 
                                data-book-id="${book.id}">
                            Preview Book
                        </button>
                    </div>
                </div>
            `;
            
            featuredBooks.appendChild(bookCard);
        });
        
        // Add event listeners to book cards
        document.querySelectorAll('.book-card').forEach(card => {
            card.addEventListener('click', function() {
                const bookId = parseInt(this.getAttribute('data-book-id'));
                showBookDetails(bookId);
            });
            
            card.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const bookId = parseInt(this.getAttribute('data-book-id'));
                    showBookDetails(bookId);
                }
            });
        });
    }
    
    function showBookDetails(bookId) {
        const book = books.find(b => b.id === bookId);
        if (!book) return;
        
        bookModalBody.innerHTML = `
            <div class="row">
                <div class="col-md-4">
                    <div class="${book.coverColor} text-white text-center py-5 rounded mb-3">
                        <i class="fas ${book.icon} fa-5x"></i>
                    </div>
                </div>
                <div class="col-md-8">
                    <h4>${book.title}</h4>
                    <p class="text-muted">by ${book.author}</p>
                    <p>${book.description}</p>
                    <hr>
                    <div class="row">
                        <div class="col-6">
                            <p><strong>Category:</strong> ${book.category}</p>
                            <p><strong>Pages:</strong> ${book.pages}</p>
                        </div>
                        <div class="col-6">
                            <p><strong>Rating:</strong> ${book.rating}/5.0</p>
                            <p><strong>Format:</strong> PDF, EPUB, MOBI</p>
                        </div>
                    </div>
                    <div class="mt-3">
                        <h6>Accessibility Features:</h6>
                        <div class="d-flex flex-wrap gap-2">
                            <span class="badge bg-success">Screen Reader</span>
                            <span class="badge bg-success">Text-to-Speech</span>
                            <span class="badge bg-success">Adjustable Text</span>
                            <span class="badge bg-success">High Contrast</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        readBookBtn.onclick = function() {
            alert(`Opening "${book.title}" in reader mode...`);
            bookModal.hide();
        };
        
        bookModal.show();
    }
    
    function searchBooks(searchTerm) {
        const results = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm) ||
                        book.author.toLowerCase().includes(searchTerm) ||
            book.category.toLowerCase().includes(searchTerm)
        );
        
        // Clear and display search results
        featuredBooks.innerHTML = '';
        
        if (results.length > 0) {
            results.forEach(book => {
                const bookCard = document.createElement('div');
                bookCard.className = 'col-md-3 col-sm-6';
                bookCard.innerHTML = `
                    <div class="book-card card h-100" data-book-id="${book.id}" role="button" tabindex="0">
                        <div class="book-cover ${book.coverColor} text-white text-center py-4">
                            <i class="fas ${book.icon} fa-4x"></i>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title">${book.title}</h5>
                            <p class="card-text text-muted">by ${book.author}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="badge bg-primary">${book.category}</span>
                                <span class="text-warning">
                                    <i class="fas fa-star"></i> ${book.rating}
                                </span>
                            </div>
                        </div>
                        <div class="card-footer bg-transparent">
                            <button class="btn btn-sm btn-outline-primary w-100 preview-book" 
                                    data-book-id="${book.id}">
                                Preview Book
                            </button>
                        </div>
                    </div>
                `;
                
                featuredBooks.appendChild(bookCard);
            });
            
            // Re-add event listeners to new cards
            document.querySelectorAll('.book-card').forEach(card => {
                card.addEventListener('click', function() {
                    const bookId = parseInt(this.getAttribute('data-book-id'));
                    showBookDetails(bookId);
                });
                
                card.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const bookId = parseInt(this.getAttribute('data-book-id'));
                        showBookDetails(bookId);
                    }
                });
            });
        } else {
            featuredBooks.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-search fa-3x text-muted mb-3"></i>
                    <h4>No books found</h4>
                    <p class="text-muted">Try searching with different keywords</p>
                </div>
            `;
        }
    }
    
    function filterBooksByCategory(category) {
        const filteredBooks = books.filter(book => 
            book.category.toLowerCase() === category.toLowerCase()
        );
        
        // Clear and display filtered results
        featuredBooks.innerHTML = '';
        
        if (filteredBooks.length > 0) {
            filteredBooks.forEach(book => {
                const bookCard = document.createElement('div');
                bookCard.className = 'col-md-3 col-sm-6';
                bookCard.innerHTML = `
                    <div class="book-card card h-100" data-book-id="${book.id}" role="button" tabindex="0">
                        <div class="book-cover ${book.coverColor} text-white text-center py-4">
                            <i class="fas ${book.icon} fa-4x"></i>
                        </div>
                        <div class="card-body">
                            <h5 class="card-title">${book.title}</h5>
                            <p class="card-text text-muted">by ${book.author}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="badge bg-primary">${book.category}</span>
                                <span class="text-warning">
                                    <i class="fas fa-star"></i> ${book.rating}
                                </span>
                            </div>
                        </div>
                        <div class="card-footer bg-transparent">
                            <button class="btn btn-sm btn-outline-primary w-100 preview-book" 
                                    data-book-id="${book.id}">
                                Preview Book
                            </button>
                        </div>
                    </div>
                `;
                
                featuredBooks.appendChild(bookCard);
            });
            
            // Re-add event listeners
            document.querySelectorAll('.book-card').forEach(card => {
                card.addEventListener('click', function() {
                    const bookId = parseInt(this.getAttribute('data-book-id'));
                    showBookDetails(bookId);
                });
                
                card.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const bookId = parseInt(this.getAttribute('data-book-id'));
                        showBookDetails(bookId);
                    }
                });
            });
            
            // Scroll to featured section
            document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    function updateReaderPage() {
        if (currentReaderPage >= 0 && currentReaderPage < readerPages.length) {
            readerContent.innerHTML = `<p>${readerPages[currentReaderPage]}</p>`;
            currentPage.textContent = currentReaderPage + 1;
            
            // Update button states
            prevPage.disabled = currentReaderPage === 0;
            nextPage.disabled = currentReaderPage === readerPages.length - 1;
            
            // Add visual feedback
            prevPage.classList.toggle('disabled', currentReaderPage === 0);
            nextPage.classList.toggle('disabled', currentReaderPage === readerPages.length - 1);
        }
    }
    
    // Initialize reader with first page
    updateReaderPage();
    
    // Add event listeners for preview book buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('preview-book')) {
            const bookId = parseInt(e.target.getAttribute('data-book-id'));
            showBookDetails(bookId);
        }
    });
    
    // Add keyboard navigation for modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            bookModal.hide();
        }
    });
    
    // Initialize accessibility features
    function initAccessibility() {
        // Ensure all interactive elements have proper roles
        document.querySelectorAll('[role="button"]').forEach(el => {
            if (!el.hasAttribute('tabindex')) {
                el.setAttribute('tabindex', '0');
            }
        });
        
        // Add focus outlines for keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });
        
        document.addEventListener('mousedown', function() {
            document.body.classList.remove('keyboard-navigation');
        });
    }
    
    // Initialize accessibility on page load
    initAccessibility();
    
    // Add CSS for keyboard navigation
    const style = document.createElement('style');
    style.textContent = `
        .keyboard-navigation :focus {
            outline: 3px solid #4361ee !important;
            outline-offset: 2px !important;
        }
        
        .book-card:focus, .category-card:focus {
            box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.3);
        }
        
        .book-card[tabindex="0"]:focus {
            transform: translateY(-3px);
        }
    `;
    document.head.appendChild(style);
    
    // Statistics animation
    function animateStatistics() {
        const stats = document.querySelectorAll('.stat-item h3');
        stats.forEach(stat => {
            const finalValue = stat.textContent;
            if (finalValue.includes('%') || finalValue.match(/\d/)) {
                let current = 0;
                const target = parseInt(finalValue.replace(/\D/g, ''));
                const increment = target / 50; // 50 steps for animation
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    
                    if (finalValue.includes('%')) {
                        stat.textContent = Math.round(current) + '%';
                    } else {
                        stat.textContent = Math.round(current);
                    }
                }, 30);
            }
        });
    }
    
    // Start statistics animation when in view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStatistics();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Book reading time estimation
    function estimateReadingTime(pages) {
        const wordsPerPage = 300;
        const readingSpeed = 200; // words per minute
        const totalWords = pages * wordsPerPage;
        const minutes = Math.ceil(totalWords / readingSpeed);
        
        if (minutes < 60) {
            return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
        } else {
            const hours = Math.floor(minutes / 60);
            const remainingMinutes = minutes % 60;
            return `${hours} hour${hours !== 1 ? 's' : ''}${remainingMinutes > 0 ? ` ${remainingMinutes} minute${remainingMinutes !== 1 ? 's' : ''}` : ''}`;
        }
    }
    
    // Add reading time to book details
    document.addEventListener('bookModalShown', function() {
        const currentBook = books.find(book => 
            book.title === document.querySelector('#bookModal h4').textContent
        );
        
        if (currentBook) {
            const readingTime = estimateReadingTime(currentBook.pages);
            const timeElement = document.createElement('p');
            timeElement.innerHTML = `<strong>Estimated reading time:</strong> ${readingTime}`;
            
            const bookDetails = document.querySelector('#bookModal .row .col-md-8');
            if (bookDetails) {
                const existingTime = bookDetails.querySelector('[data-reading-time]');
                if (existingTime) {
                    existingTime.remove();
                }
                timeElement.setAttribute('data-reading-time', 'true');
                bookDetails.querySelector('hr').after(timeElement);
            }
        }
    });
    
    // Custom event for modal shown
    document.getElementById('bookModal').addEventListener('shown.bs.modal', function() {
        document.dispatchEvent(new Event('bookModalShown'));
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Export functions for testing if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initEibrary,
        estimateReadingTime,
        searchBooks: function(books, term) {
            return books.filter(book => 
                book.title.toLowerCase().includes(term) ||
                book.author.toLowerCase().includes(term) ||
                book.category.toLowerCase().includes(term)
            );
        }
    };
}