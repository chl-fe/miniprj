import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import RecentMusical from '../../components/main/recentMusical/RecentMusical';
import RecentRecord from '../../components/main/recentRecord/RecentRecord';
import Visual from '../../components/main/visual/Visual';

const MainPage = () => {
    return (
        <>
            <Header />
            <Visual />
            <RecentMusical />
            <RecentRecord />
            <Footer />
        </>
    );
};

export default MainPage;
