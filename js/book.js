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
// 구글 Books API로 책 불러오기
// =========================================================
const API_KEY = 'AIzaSyACGh0gh3YUQpVbqHyl_BVwDxGqjPOrU-s';

async function fetchBooks(query) {
    const params = new URLSearchParams({
        q: query,
        maxResults: '40',      // 구글은 최대 40권 (표지 없는 책을 빼도 12칸을 채우려고 넉넉히)
        langRestrict: 'ko',    // 한국어 책만
        key: API_KEY
    });
    const url = `https://www.googleapis.com/books/v1/volumes?${params}`;

    const response = await fetch(url);   // 구글은 키가 주소에 들어가서 헤더가 필요 없어요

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

        try {
            const data = await fetchBooks(query);

            // 표지가 있는 책만 고르기
            const books = (data.items || []).filter(item => item.volumeInfo?.imageLinks?.thumbnail);

            const boxElements = section.querySelectorAll(".book");

            boxElements.forEach((box, i) => {
                const item = books[i];
                if (!item) return;

                const info = item.volumeInfo;
                const authors = (info.authors || []).join(', ');
                const price = priceText(item.saleInfo);

                // 저자는 항상, 가격은 있을 때만 보여주기
                box.innerHTML = `<img src="${toHttps(info.imageLinks.thumbnail)}" alt="${escapeHtml(info.title)}">
                        <h3>${escapeHtml(info.title)}</h3>
                        ${authors ? `<p class="author">${escapeHtml(authors)}</p>` : ''}
                        ${price ? `<p><span></span><span>${price}</span></p>` : ''}
                        `;
            });
        } catch (error) {
            // 한 칸이 실패해도 다음 칸은 계속 채워요
            console.log(`에러발생 (${query})`, error);
        }
    }
}

bookData();
