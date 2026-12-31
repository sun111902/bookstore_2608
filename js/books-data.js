// 미리 저장해 둔 책 목록 (API 키가 필요 없어요)
const BOOKS_DATA = {
  "novel": [
    {
      "title": "소설책",
      "authors": "기혁",
      "thumb": "https://books.google.com/books/content?id=WNjUEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,100원"
    },
    {
      "title": "추리소설 잘 쓰는 공식",
      "authors": "이상우",
      "thumb": "https://books.google.com/books/content?id=khJyAwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,640원"
    },
    {
      "title": "감상소설",
      "authors": "양선형 ",
      "thumb": "https://books.google.com/books/content?id=q3WBDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,190원"
    },
    {
      "title": "AI와 웹소설",
      "authors": "박성준",
      "thumb": "https://books.google.com/books/content?id=cHqPEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,640원"
    },
    {
      "title": "소설의 잔상",
      "authors": "조상준",
      "thumb": "https://books.google.com/books/content?id=DfcxEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "15,120원"
    },
    {
      "title": "구보 박태원 소설 다시 읽기",
      "authors": "나은진",
      "thumb": "https://books.google.com/books/content?id=nvgxEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "13,860원"
    },
    {
      "title": "클래시컬 차이니즈 중국소설 20",
      "authors": "최금옥",
      "thumb": "https://books.google.com/books/content?id=efcxEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,080원"
    }
  ],
  "person": [
    {
      "title": "구해줘 Sauve-moi",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=lBSlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "9,900원"
    },
    {
      "title": "센 강의 이름 모를 여인",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=fhSlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,350원"
    },
    {
      "title": "인생은 소설이다",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=8BSlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "9,900원"
    },
    {
      "title": "당신 없는 나는",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=shSlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "5,400원"
    },
    {
      "title": "사랑하기 때문에",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=AhWlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "11,250원"
    },
    {
      "title": "지금 이 순간",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=jBSlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,100원"
    },
    {
      "title": "파리의 아파트",
      "authors": "기욤 뮈소",
      "thumb": "https://books.google.com/books/content?id=nBSlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "9,000원"
    }
  ],
  "cartoon": [
    {
      "title": "원피스. 42",
      "authors": "Eiichiro Oda",
      "thumb": "https://books.google.com/books/content?id=uJeTMwAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "원피스 51",
      "authors": "EIICHIRO ODA",
      "thumb": "https://books.google.com/books/content?id=BlhrCwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,000원"
    },
    {
      "title": "원피스 01",
      "authors": "EIICHIRO ODA",
      "thumb": "https://books.google.com/books/content?id=AUprCwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,000원"
    },
    {
      "title": "원피스 33",
      "authors": "EIICHIRO ODA",
      "thumb": "https://books.google.com/books/content?id=XVBrCwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,000원"
    },
    {
      "title": "원피스 파티 07",
      "authors": "Eiichiro Oda, Ei Andoh",
      "thumb": "https://books.google.com/books/content?id=B21yEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,500원"
    },
    {
      "title": "원피스 파티 01",
      "authors": "Eiichiro Oda, Ei Andoh",
      "thumb": "https://books.google.com/books/content?id=pPzvDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,500원"
    },
    {
      "title": "원피스 파티 03",
      "authors": "Eiichiro Oda, Ei Andoh",
      "thumb": "https://books.google.com/books/content?id=ovzvDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,500원"
    }
  ],
  "religion": [
    {
      "title": "사람의 종교 종교의 사람(양장본 HardCover)",
      "authors": "김승혜",
      "thumb": "https://books.google.com/books/content?id=SAMyNwAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "종교란 무엇인가",
      "authors": "오강남",
      "thumb": "https://books.google.com/books/content?id=CmbSEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "13,500원"
    },
    {
      "title": "종교의 철학적 의미(2판)",
      "authors": "마이클피터슨",
      "thumb": "https://books.google.com/books/content?id=uAdHdFlKHkMC&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": ""
    },
    {
      "title": "종교와 인간",
      "authors": "서광선",
      "thumb": "https://books.google.com/books/content?id=4Kfx7VpSVowC&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": ""
    },
    {
      "title": "종교에서 철학으로",
      "authors": "F.M.콘퍼드",
      "thumb": "https://books.google.com/books/content?id=ba01vDQaFi0C&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": ""
    },
    {
      "title": "종교란 무엇인가 - 신의 실체에서 종교 전쟁까지",
      "authors": "오강남",
      "thumb": "https://books.google.com/books/content?id=WSixAwAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "지성적 공간 안에서의 종교",
      "authors": "정진홍",
      "thumb": "https://books.google.com/books/content?id=JobCDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "17,100원"
    }
  ],
  "oldbook": [
    {
      "title": "한국 불교 연구",
      "authors": "이기영",
      "thumb": "https://books.google.com/books/content?id=LTx3PgAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "동아시아 불교에서 대립과 논쟁",
      "authors": "런민(人民)대학 불교와종교학이론연구소, 도요(東洋)대학 동양학연구소, 금강대학교 불교문화연구소",
      "thumb": "https://books.google.com/books/content?id=vKEeCgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "16,200원"
    },
    {
      "title": "불교와 마음",
      "authors": "황정원",
      "thumb": "https://books.google.com/books/content?id=EzoCEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "22,500원"
    },
    {
      "title": "근대 일본과 불교(불교사상 시리즈 2)",
      "authors": "스에키후미히코",
      "thumb": "https://books.google.com/books/content?id=4k2eQQAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "하나님 사상 과 불교 의 기원",
      "authors": "안창범",
      "thumb": "https://books.google.com/books/content?id=jJ4JAQAAMAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "호남 의 불교 문화 와 불교 유적",
      "authors": "윤덕향",
      "thumb": "https://books.google.com/books/content?id=cvayAAAAIAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "불교 철학 의 한국적 전개",
      "authors": "서경수",
      "thumb": "https://books.google.com/books/content?id=hod1AAAAIAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    }
  ],
  "price1": [
    {
      "title": "며느리에게주는요리책",
      "authors": "장선용",
      "thumb": "https://books.google.com/books/content?id=MUXTvUKC4hYC&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": ""
    },
    {
      "title": "이탈리아 가정요리",
      "authors": "박주희",
      "thumb": "https://books.google.com/books/content?id=2S6RAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "요리 평론을 너무 잘함 7권",
      "authors": "비수(飛秀)",
      "thumb": "https://books.google.com/books/content?id=uhFlEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "2,880원"
    },
    {
      "title": "사랑을 요리로 배운 여자 2(완결)",
      "authors": "청별",
      "thumb": "https://books.google.com/books/content?id=4OhUDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "3,150원"
    },
    {
      "title": "세계 요리가 집밥으로 빛나는 순간",
      "authors": "윤지영",
      "thumb": "https://books.google.com/books/content?id=DircEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "18,720원"
    },
    {
      "title": "1분 요리 뚝딱이형",
      "authors": "뚝딱이형",
      "thumb": "https://books.google.com/books/content?id=_VfGEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "15,840원"
    },
    {
      "title": "이탈리아요리의 기본(요리 초년생을 위한 기초 요리 시리즈 4)",
      "authors": "중앙M&B 편집부",
      "thumb": "https://books.google.com/books/content?id=xg7vJgAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "요리의 제왕 6권",
      "authors": "필건",
      "thumb": "https://books.google.com/books/content?id=uAb2EAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "2,880원"
    },
    {
      "title": "마법의 향기",
      "authors": "이민지",
      "thumb": "https://books.google.com/books/content?id=0IEZ0AEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "셩경요리",
      "authors": "C. L. Butterfield",
      "thumb": "https://books.google.com/books/content?id=ArJmMw9XyNAC&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "비건 일본식 요리책",
      "authors": "남호육",
      "thumb": "https://books.google.com/books/content?id=jttt0AEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "요리하는 대공비 1",
      "authors": "이사이(利)",
      "thumb": "https://books.google.com/books/content?id=dLx_EAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "2,700원"
    }
  ],
  "price2": [
    {
      "title": "인문의 마음으로 세상을 읽다",
      "authors": "염철현",
      "thumb": "https://books.google.com/books/content?id=7wMbEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "14,400원"
    },
    {
      "title": "인문콘텐츠 제4호",
      "authors": "인문콘텐츠학회",
      "thumb": "https://books.google.com/books/content?id=khDYMAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "운동의 인문학적 사유",
      "authors": "이학준",
      "thumb": "https://books.google.com/books/content?id=7vkxEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,820원"
    },
    {
      "title": "인문정신과 인문학(지식의 지평 2)",
      "authors": "",
      "thumb": "https://books.google.com/books/content?id=dDGkAQAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "인공지능인문학",
      "authors": "신종우, AI",
      "thumb": "https://books.google.com/books/content?id=uj-cEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "17,100원"
    },
    {
      "title": "디지털 인문학의 이해",
      "authors": "지중해지역원",
      "thumb": "https://books.google.com/books/content?id=WgoyEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "11,340원"
    },
    {
      "title": "싸우는 인문학",
      "authors": "강양구, 강유정, 강응천, 김원, 김태환, 노정태, 맹정현, 서동욱, 서동진, 신상숙, 신정근, 우찬제, 윤성우, 이남석, 이상헌, 장석만, 전상진, 정영훈, 진태원, 최정우, 표정훈, 한보희",
      "thumb": "https://books.google.com/books/content?id=nAAPCAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,710원"
    },
    {
      "title": "인문학 특강",
      "authors": "이상선",
      "thumb": "https://books.google.com/books/content?id=cHN5EQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,530원"
    },
    {
      "title": "인문 학문 의 사명",
      "authors": "조동일",
      "thumb": "https://books.google.com/books/content?id=j_FHAAAAMAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "한국 인문, 사회 과학 연구, 이대로 좋은가",
      "authors": "권영민",
      "thumb": "https://books.google.com/books/content?id=dEO4_4kc8wwC&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "한국인문학의서양콤플렉스",
      "authors": "이진우",
      "thumb": "https://books.google.com/books/content?id=7KoNAQAAMAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "한국인문진흥정책기반조성방안",
      "authors": "",
      "thumb": "https://books.google.com/books/content?id=JzQzAQAAIAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    }
  ],
  "price3": [
    {
      "title": "예술과 아름다움의 기준",
      "authors": "소금소금 예술팀",
      "thumb": "https://books.google.com/books/content?id=Qjj1EQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "12,420원"
    },
    {
      "title": "예술이란 무엇인가",
      "authors": "레프 니콜라예비치 톨스토이 (Lev Nikolayevich Tolstoy)",
      "thumb": "https://books.google.com/books/content?id=o7DoEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,620원"
    },
    {
      "title": "예술과 관객: 이해를 위한 기초 안내서",
      "authors": "지식이야기 예술팀",
      "thumb": "https://books.google.com/books/content?id=187CEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "12,420원"
    },
    {
      "title": "검열의 미학: 예술을 둘러싼 규제의 논리",
      "authors": "지식이야기 예술팀",
      "thumb": "https://books.google.com/books/content?id=Ph64EQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "15,120원"
    },
    {
      "title": "종교와 예술의 이해: 개념·역사·해석",
      "authors": "지식이야기 예술팀",
      "thumb": "https://books.google.com/books/content?id=7h24EQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "15,120원"
    },
    {
      "title": "사랑과 예술, 아모르파티",
      "authors": "정병기",
      "thumb": "https://books.google.com/books/content?id=BYbqEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,800원"
    },
    {
      "title": "예술이 교육이다: 유럽에서 만난 예술교육",
      "authors": "곽덕주·남인우·임미혜",
      "thumb": "https://books.google.com/books/content?id=8vU_DwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,800원"
    },
    {
      "title": "에곤 실레, 예술가의 표현과 떨림",
      "authors": "박신양, 안현배",
      "thumb": "https://books.google.com/books/content?id=o0ZTEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "13,860원"
    },
    {
      "title": "조선 예술",
      "authors": "",
      "thumb": "https://books.google.com/books/content?id=8NOyAAAAIAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "광고와 예술",
      "authors": "배리호프먼",
      "thumb": "https://books.google.com/books/content?id=4FRwAgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "27,360원"
    },
    {
      "title": "에이블 아트(경기문화재단 새로운 예술 1)",
      "authors": "한국시각장애인예술협회",
      "thumb": "https://books.google.com/books/content?id=XWcFMwAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "미학적 거리와 예술 경험의 형식",
      "authors": "소금소금 예술팀",
      "thumb": "https://books.google.com/books/content?id=XXftEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "12,420원"
    }
  ],
  "price4": [
    {
      "title": "지식의 방주038 대한민국 여행트렌드 2018 Ⅸ. 여행과 윤리(Travel Ethics)",
      "authors": "조명화",
      "thumb": "https://books.google.com/books/content?id=b9VODwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,910원"
    },
    {
      "title": "대한민국 역사여행 버킷리스트",
      "authors": "최미선, 신석교",
      "thumb": "https://books.google.com/books/content?id=FKlaEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "14,490원"
    },
    {
      "title": "여행작가 바이블 1교시 여행작가란 무엇인가",
      "authors": "조명화(B급여행)",
      "thumb": "https://books.google.com/books/content?id=KXjECwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "2,970원"
    },
    {
      "title": "진짜 일본여행",
      "authors": "한미정",
      "thumb": "https://books.google.com/books/content?id=VvmfEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "9,000원"
    },
    {
      "title": "60일의 지구 여행",
      "authors": "곽명숙",
      "thumb": "https://books.google.com/books/content?id=BfeyDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "10,710원"
    },
    {
      "title": "여행 매거진 PINCAKE NO.2 (한국어판)",
      "authors": "PINCAKE, 오상용, 한수현, 김홍수",
      "thumb": "https://books.google.com/books/content?id=j0-WBAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "900원"
    },
    {
      "title": "미국 본토 48개 州 자동차 여행記",
      "authors": "정승봉",
      "thumb": "https://books.google.com/books/content?id=1RXgEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "4,500원"
    },
    {
      "title": "다른여행",
      "authors": "김종우",
      "thumb": "https://books.google.com/books/content?id=oFM7EQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,550원"
    },
    {
      "title": "내 안의 여행 유전자",
      "authors": "이진주",
      "thumb": "https://books.google.com/books/content?id=rfKjQAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "리얼 런던 2025~2026",
      "authors": "장은정",
      "thumb": "https://books.google.com/books/content?id=fIzZEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "14,400원"
    },
    {
      "title": "경상북도 이야기 여행",
      "authors": "한국여행작가협회",
      "thumb": "https://books.google.com/books/content?id=fzlOQwAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "이혼여행",
      "authors": "오렌지향기",
      "thumb": "https://books.google.com/books/content?id=1b5bXaqOjGIC&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "2,250원"
    }
  ],
  "price5": [
    {
      "title": "유럽경제입문",
      "authors": "일본경제신문사",
      "thumb": "https://books.google.com/books/content?id=QRG4MQAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "인도 경제를 해부한다",
      "authors": "삼성경제연구소",
      "thumb": "https://books.google.com/books/content?id=osrUMAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "한국경제 대전환",
      "authors": "최용식",
      "thumb": "https://books.google.com/books/content?id=2XiKEQAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "16,560원"
    },
    {
      "title": "Minimum Study for Economics",
      "authors": "Ji Wung Mun",
      "thumb": "https://books.google.com/books/content?id=Vq3v0AEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "비거노믹스와 지속가능 경제",
      "authors": "소금소금 금융팀",
      "thumb": "https://books.google.com/books/content?id=y1wgEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "17,820원"
    },
    {
      "title": "맛있는 경제 톡 쏘는 경제",
      "authors": "허원순외",
      "thumb": "https://books.google.com/books/content?id=XPzpMQAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "근로자",
      "authors": "",
      "thumb": "https://books.google.com/books/content?id=b903AAAAIAAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": ""
    },
    {
      "title": "Promoting Innovative Development in the Asia-Pacific Region Through the Internet Economy",
      "authors": "Korea Institute for International Economic Policy (South Korea)",
      "thumb": "https://books.google.com/books/content?id=5nOSBgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "8,500원"
    },
    {
      "title": "한국 사회과 교육과정 탐구:분석 및 모형 개발 탐색",
      "authors": "박은종",
      "thumb": "https://books.google.com/books/content?id=HmkyEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "27,090원"
    },
    {
      "title": "경제교과서 살리기",
      "authors": "한국사회경제학회",
      "thumb": "https://books.google.com/books/content?id=tgwGMgAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "글로벌경제 100가지 상식",
      "authors": "일본경제신문사",
      "thumb": "https://books.google.com/books/content?id=SVeaAAAACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      "price": ""
    },
    {
      "title": "김정일 시대 북한의 과학기술정책",
      "authors": "변상정",
      "thumb": "https://books.google.com/books/content?id=TvgxEgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api",
      "price": "18,270원"
    }
  ]
};
