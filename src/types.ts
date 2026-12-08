export type Genre = "SF" | "드라마" | "액션" | "스릴러" | "공포" | "멜로"
export type AgeRating = "all" | "12" | "15" | "19"
export type ShowStatus = "상영 예정" | "상영중" | "상영 종료"


export type CastMember = {
    id: number;
    name: string;   // 배우 이름
    role: string;   // 배역 이름
}

export type Review = {
    id: number;
    author: string; // 작성자
    rating: number; // 1~5점 => 평균 평점 계산용
    content: string;
}

export type Movie = {
    id: number;
    title: string;
    poster: string;
    genre: Genre;
    agerating: AgeRating;
    showstatus: ShowStatus;
    dirctor: string;
    runtime: number;
    synopsis: string;
    cast: CastMember[];
    review: Review[];
}