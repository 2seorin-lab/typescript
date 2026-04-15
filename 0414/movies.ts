const url = 'http://raw.githubusercontent.com/wapj/jsbackend/main/movieinfo.json';

interface Movie {
    title: string;
}
interface MovieInfo{
    articleList:Movie[];
}
interface RankInfo{
    title:string;
    rank:number;
}

// 1. 데이터 가져오기
async function fetchMovieData(url: string):Promise<MovieInfo> {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('요청에 실패. 상태코드: ' + response.status);
    }

    const data:MovieInfo = await response.json();
    return data;
}

// 2. 데이터 검증
function validateMovieData(data: MovieInfo) {
    if (!data.articleList || data.articleList.length === 0) {
        throw new Error('데이터가 없습니다.');
    }
}

// 3. 영화 정보 추출
function extractMovieInfos(articleList: Array<Movie>):Array<RankInfo> {
    return articleList.map((article, idx) => ({
        title: article.title,
        rank: idx + 1,
    }));
}

// 4. 영화 출력
function displayMovies(movieInfos: Array<RankInfo>) {
    for (const movie of movieInfos) {
        console.log(`${movie.rank}위는 ${movie.title}.`);
    }
}

async function movies():Promise <void>{
    try {
        const data = await fetchMovieData(url);
        validateMovieData(data);

        const movieInfos = extractMovieInfos(data.articleList);
        displayMovies(movieInfos);
    } catch (err:unknown) {//unknown은 any랑 다름. 
        if (err instanceof Error) {
            console.error('에러 발생:', err.message);
        }
    }
}

movies();
