// [Union 타입] 정해진 값 중 하나만 들어갈 수 있게 제한
// → 오타("SF " 등)나 없는 장르를 넣으면 바로 빨간 줄로 알려 줌
export type Genre = "SF" | "드라마" | "액션" | "로맨스" | "스릴러";

// 관람 등급을 숫자가 아닌 문자열로 한 이유: "전체관람가(ALL)"도 표현하려고
export type AgeRating = "ALL" | "12" | "15" | "19";

export type ShowStatus = "상영 예정" | "상영 중" | "상영 종료";

// [객체 타입] 출연진 1명의 모양
export type CastMember = {
  id: number; // 각 배우를 구분하는 고유 번호 (나중에 map의 key로 사용)
  name: string; // 배우 이름
  role: string; // 배역 → 이름과 나눠야 카드에 두 줄로 따로 보여 줄 수 있음
};

// [객체 타입] 리뷰 1개의 모양
export type Review = {
  id: number;
  author: string;
  rating: number; // 숫자여야 평균 평점을 계산할 수 있음
  content: string;
  date: string;
};

// [객체 타입] 영화 1편의 모양
export type Movie = {
  id: number;
  title: string;
  poster: string; // 이미지 주소 → <img src>에 넣음
  genre: Genre; // 위에서 만든 Union 타입을 재사용
  ageRating: AgeRating;
  showStatus: ShowStatus;
  releaseDate: string;
  runtime: number; // 분 단위 숫자로 저장 → 함수로 "2시간 8분" 변환
  director: string;
  synopsis: string;
  cast: CastMember[]; // 객체 타입의 배열 → Movie와 CastMember를 연결
  reviews: Review[]; // 객체 타입의 배열 → Movie와 Review를 연결
};

export type LoadStatus = "loading" | "success" | "error";
export type ViewMode = "list" | "detail";
export type ReviewInput = {
  author: string;
  rating: number;
  content: string;
};
