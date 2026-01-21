import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './pages/main';
import ListPage from './pages/list';
import RecordPage from './pages/record';

const App = () => {
    return (
        <BrowserRouter>
            <>
                <Routes>
                    {/* 화면에 보이는영역 */}
                    <Route path="/" element={<MainPage />} />
                    <Route path="/list" element={<ListPage />} />
                    <Route path="/record" element={<RecordPage />} />
                </Routes>
            </>
        </BrowserRouter>
    );
};

export default App;
