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
// 책 보여주기: js/books-data.js에 저장된 목록을 써요 (API 키 필요 없음)
// =========================================================
// 표지가 없는 책에 쓰는 회색 그림 (코드 안에서 만들어서 외부 서비스를 안 써요)
const NO_COVER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="180" viewBox="0 0 128 180">' +
    '<rect width="128" height="180" fill="#E9ECEF"/>' +
    '<text x="64" y="94" font-size="13" text-anchor="middle" fill="#868E96" font-family="sans-serif">표지 준비 중</text>' +
    '</svg>'
);

// 글자 안에 < > 같은 기호가 있어도 화면이 깨지지 않게 바꿔요
function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function showBooks() {
    Object.entries(BOOKS_DATA).forEach(([sectionId, books]) => {
        document.querySelectorAll(`#${sectionId} .book`).forEach((box, i) => {
            const book = books[i];
            if (!book) return;

            const title = escapeHtml(book.title);
            const authors = escapeHtml(book.authors);

            // 제목 1줄 · 저자 1줄 · 가격(있을 때만)
            box.innerHTML = `<img src="${escapeHtml(book.thumb) || NO_COVER}" alt="${title}">
                        <h3 class="book-title" title="${title}">${title}</h3>
                        <div class="book-author" title="${authors}">${authors || '&nbsp;'}</div>
                        <p class="book-price">${book.price ? `<span></span><span>${book.price}</span>` : '&nbsp;'}</p>
                        `;
        });
    });
}

showBooks();
