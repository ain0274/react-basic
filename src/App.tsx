import { BrowserRouter, Routes, Route } from "react-router-dom"
import MainPage from "@pages/index/index"
import BookmarkPage from "@pages/bookmark/index"
import { RecoilRoot } from "@swarmica/recoil"
import { Suspense } from "react"

function App() {
  return (
    <RecoilRoot>
      {/* 2. Suspense로 감싸고 로딩 UI 넣어주기 */}
      <Suspense fallback={<div>로딩 중...</div>}>
        <BrowserRouter basename="/react-basic">
          <Routes>
            <Route index path="/" element={<MainPage />}></Route>
            <Route path="search/:id" element={<MainPage />}></Route>
            <Route path="/bookmark" element={<BookmarkPage />}></Route>
          </Routes>
        </BrowserRouter>
      </Suspense>
    </RecoilRoot>
    
  )
}

export default App