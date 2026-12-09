// 타입만 가져오므로 import type (실행 코드에는 포함되지 않음)
// data 폴더 안에 있으니 ../ 로 한 단계 위의 types.ts를 찾음
import type { Movie } from "../types";

// Movie[] 로 타입을 붙여 두면, 필드를 빼먹거나 잘못 쓰면 에러가 남
// 순서 약속: [0] = 메인 영화, [1]~[3] = 추천 영화
export const movies: Movie[] = [
  {
    id: 1, // id는 영화마다 반드시 달라야 함 (중복 시 key 경고 + 버그)
    title: "시간의 정원",
    poster: "https://placehold.co/400x600?text=Garden+of+Time", // 임시 이미지
    genre: "SF",
    ageRating: "12",
    showStatus: "상영 중",
    releaseDate: "2026-11-25",
    runtime: 128,
    director: "김하늘",
    synopsis:
      "멈춰 버린 시계탑 아래, 매일 같은 하루를 반복하는 작은 마을. 정원사 수아는 시간이 흐르지 않는 이유가 정원에 숨겨져 있다는 사실을 알게 된다.",
    // 과제 조건: 메인 영화 출연진 3명 이상
    cast: [
      { id: 1, name: "이서연", role: "정원사 수아" },
      { id: 2, name: "박준호", role: "소년 도윤" },
      { id: 3, name: "최민정", role: "시계공 할머니" },
      { id: 4, name: "정우성", role: "마을 이장" },
    ],
    // 과제 조건: 메인 영화 리뷰 3개 이상
    reviews: [
      {
        id: 1,
        author: "영화덕후",
        rating: 5,
        content: "영상미가 정말 아름다워요.",
        date: "2026-11-28",
      },
      {
        id: 2,
        author: "주말관객",
        rating: 4,
        content: "설정이 신선하고 연기가 좋았어요.",
        date: "2026-11-30",
      },
      {
        id: 3,
        author: "팝콘러버",
        rating: 3,
        content: "중반부가 조금 늘어지지만 결말은 만족.",
        date: "2026-12-02",
      },
    ],
  },
  {
    id: 2,
    title: "마지막 신호",
    poster: "https://placehold.co/400x600?text=Last+Signal",
    genre: "SF",
    ageRating: "15",
    showStatus: "상영 중",
    releaseDate: "2026-10-15",
    runtime: 115,
    director: "오지훈",
    synopsis: "우주 정거장에 도착한 정체불명의 신호를 해독하는 이야기.",
    cast: [], // 추천 영화는 출연진을 안 보여 주므로 빈 배열
    reviews: [], // 타입에서 필수 필드라 생략하지 않고 [] 로 채움
  },
  {
    id: 3,
    title: "어느 봄날의 편지",
    poster: "https://placehold.co/400x600?text=Spring+Letter",
    genre: "로맨스",
    ageRating: "ALL",
    showStatus: "상영 예정",
    releaseDate: "2027-01-10",
    runtime: 102,
    director: "한소희",
    synopsis: "10년 전 부치지 못한 편지가 두 사람을 다시 이어 준다.",
    cast: [],
    reviews: [],
  },
  {
    id: 4,
    title: "검은 추적자",
    poster: "https://placehold.co/400x600?text=Black+Chaser",
    genre: "스릴러",
    ageRating: "19",
    showStatus: "상영 종료",
    releaseDate: "2026-06-03",
    runtime: 134,
    director: "강도윤",
    synopsis: "연쇄 사건의 범인을 쫓는 형사와 기자의 48시간.",
    cast: [],
    reviews: [],
  },
];
