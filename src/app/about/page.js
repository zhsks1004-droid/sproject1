// src/app/about/page.js

// 메타데이터를 추가하여 페이지 제목을 설정할 수 있습니다.
export const metadata = {
    title: "회사 소개",
    description: "저희 회사가 하는 일에 대해 알아보세요.",
  };
  
  export default function AboutPage() {
    return (
      <div>
        <h1>저희는 이런 일을 합니다.</h1>
        <p>
          이 페이지는 `src/app/about/page.js`에서 렌더링됩니다.
          전역 레이아웃(`layout.js`)에 정의된 헤더와 푸터가 자동으로 표시됩니다.
        </p>
      </div>
    );
  }