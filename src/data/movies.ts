import type { Movie } from "./types"

export const movies: Movie[] = [
    {
        id: 1,
        title: "명량",
        poster: "",
        genre: "액션",
        agerating: "15",
        showstatus: "상영 종료",
        dirctor: "김한민",
        runtime: 128,
        synopsis: "...",
        cast: [
            { id: 1, name: "최민식", role: "이순신" },
            { id: 2, name: "류승룡", role: "구루지마" },
            { id: 3, name: "조진웅", role: "와키자카" },
        ],
        review: [
            { id: 1, author: "김칸트", rating: 1, content: "노잼" },
            { id: 2, author: "제이나", rating: 5, content: "개큰감동" },
            { id: 3, author: "바리안", rating: 3, content: "그럭저럭" },
        ],
    },
    { id: 2, name: "나나나", genre: "드라마", agerating: 12, showstatus: "상영중" },
    { id: 3, name: "다다다", genre: "액션", agerating: 19, showstatus: "상영 중단" },
    { id: 4, name: "라라라", genre: "액션", agerating: 15, showstatus: "상영 중단" },
]