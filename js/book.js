// new section tabmenu
const tabItems = document.querySelectorAll('#new #booktab li');
const tabs = document.querySelectorAll('#new .books > div');

tabItems.forEach((tab, i) => {
    tab.addEventListener('click', () => {
        // 탭에 해당하는 리스트 보이고, 나머지는 숨기기
        tabs.forEach((tab, j) => {
            tab.style.display = (i === j) ? 'flex' : 'none';
        });
    });
});

// price section tabmenu
const pricetabItems = document.querySelectorAll('#price #booktab li');
const pricetabs = document.querySelectorAll('#price .books > div');

pricetabItems.forEach((tab, i) => {
    tab.addEventListener('click', () => {
        // 탭에 해당하는 리스트 보이고, 나머지는 숨기기
        pricetabs.forEach((tab, j) => {
            tab.style.display = (i === j) ? 'flex' : 'none';
        });
    });
});

// =========================================================
// 구글 Books API로 책 불러오기 (무료 한도 안에서 쓰기)
// =========================================================
const API_KEY = typeof GOOGLE_BOOKS_API_KEY !== 'undefined' ? GOOGLE_BOOKS_API_KEY : '';

const PAGE_SIZE = 40;        // 구글은 한 번에 최대 40권
const MAX_PAGES = 2;         // 칸이 안 차면 한 번만 더 받아요 (최대 80권)
const CACHE_PREFIX = 'bookoa-google-v1-';

// 표지가 없는 책에 쓰는 회색 그림 (코드 안에서 만들어서 외부 서비스를 안 써요)
const NO_COVER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="180" viewBox="0 0 128 180">' +
    '<rect width="128" height="180" fill="#E9ECEF"/>' +
    '<text x="64" y="94" font-size="13" text-anchor="middle" fill="#868E96" font-family="sans-serif">표지 준비 중</text>' +
    '</svg>'
);

async function fetchBooks(query, startIndex = 0) {
    const params = new URLSearchParams({
        q: query,
        maxResults: String(PAGE_SIZE),
        startIndex: String(startIndex),
        langRestrict: 'ko',    // 한국어 책만
        printType: 'books',    // 잡지 빼고 책만
        key: API_KEY
    });
    const url = `https://www.googleapis.com/books/v1/volumes?${params}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP 오류: ${response.status}`);
    }

    return response.json();
}

// 글자 안에 < > 같은 기호가 있어도 화면이 깨지지 않게 바꿔요
function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// 구글 표지 주소는 http로 와서 https로 바꿔요
function toHttps(url) {
    return (url || '').replace(/^http:\/\//, 'https://');
}

// 가격이 있으면 "13,500원", 없으면 빈 글자
function priceText(saleInfo) {
    const p = saleInfo?.retailPrice || saleInfo?.listPrice;
    if (!p || typeof p.amount !== 'number' || p.currencyCode !== 'KRW') return '';
    return `${p.amount.toLocaleString()}원`;
}

// 오늘 날짜 (하루 저장용)
function today() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

// 하루 저장: 오늘 받은 책이 있으면 꺼내 쓰기
function readCache(query) {
    try {
        const saved = JSON.parse(localStorage.getItem(CACHE_PREFIX + query) || 'null');
        if (saved && saved.date === today() && Array.isArray(saved.books)) return saved.books;
    } catch (e) { /* 저장 공간을 못 쓰는 브라우저면 그냥 넘어가요 */ }
    return null;
}

function saveCache(query, books) {
    try {
        localStorage.setItem(CACHE_PREFIX + query, JSON.stringify({ date: today(), books }));
    } catch (e) { /* 저장 공간을 못 쓰는 브라우저면 그냥 넘어가요 */ }
}

// 칸 수(need)만큼 책 모으기: 표지 있는 책 먼저, 모자라면 표지 없는 책으로 채우기
async function getBooks(query, need) {
    const cached = readCache(query);
    if (cached) return cached;

    const withCover = [];
    const noCover = [];
    const seen = new Set();

    for (let page = 0; page < MAX_PAGES; page++) {
        let data;
        try {
            data = await fetchBooks(query, page * PAGE_SIZE);
        } catch (error) {
            if (page === 0) throw error;   // 첫 번째부터 실패하면 에러
            break;                         // 두 번째가 실패하면 받은 만큼만 써요
        }

        const items = data.items || [];

        items.forEach(item => {
            const info = item.volumeInfo || {};
            if (!info.title) return;

            const authors = (info.authors || []).join(', ');
            const key = `${info.title}|${authors}`.replace(/\s+/g, '').toLowerCase();
            if (seen.has(key)) return;     // 같은 책은 한 번만
            seen.add(key);

            const book = {
                title: info.title,
                authors,
                thumb: toHttps(info.imageLinks?.thumbnail),
                price: priceText(item.saleInfo)
            };
            (book.thumb ? withCover : noCover).push(book);
        });

        if (withCover.length >= need) break;      // 칸이 다 차면 그만 받기
        if (items.length < PAGE_SIZE) break;      // 더 받을 책이 없으면 그만
    }

    const books = withCover.concat(noCover).slice(0, need);
    saveCache(query, books);
    return books;
}

async function bookData() {
    const queries = [
        { query: "소설", sectionId: "novel" },
        { query: "기욤 뮈소", sectionId: "person" },
        { query: "원피스", sectionId: "cartoon" },
        { query: "종교", sectionId: "religion" },
        { query: "불교", sectionId: "oldbook" },
        { query: "요리", sectionId: "price1" },
        { query: "인문", sectionId: "price2" },
        { query: "예술", sectionId: "price3" },
        { query: "여행", sectionId: "price4" },
        { query: "경제", sectionId: "price5" }
    ];

    for (const { query, sectionId } of queries) {
        // 보호 코드: HTML에 칸이 없으면 건너뛰기
        const section = document.querySelector(`#${sectionId}`);
        if (!section) {
            console.warn(`#${sectionId} 칸이 HTML에 없어서 건너뛰어요`);
            continue;
        }

        const boxElements = section.querySelectorAll(".book");

        try {
            const books = await getBooks(query, boxElements.length);

            boxElements.forEach((box, i) => {
                const book = books[i];
                if (!book) return;

                const title = escapeHtml(book.title);
                const authors = escapeHtml(book.authors);

                // 제목 1줄 · 저자 1줄 · 가격(있을 때만)
                // title="..." 덕분에 잘린 글자는 마우스를 올리면 전체가 보여요
                box.innerHTML = `<img src="${book.thumb || NO_COVER}" alt="${title}">
                        <h3 class="book-title" title="${title}">${title}</h3>
                        <div class="book-author" title="${authors}">${authors || '&nbsp;'}</div>
                        <p class="book-price">${book.price ? `<span></span><span>${book.price}</span>` : '&nbsp;'}</p>
                        `;
            });
        } catch (error) {
            // 한 칸이 실패해도 다음 칸은 계속 채워요
            console.log(`에러발생 (${query})`, error);
        }
    }
}

bookData();