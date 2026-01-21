import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import FilterBar from '../../components/list/filterBar/FilterBar';
import MusicalList from '../../components/list/musicalList/MusicalList';
import './style.css';
import musicalData from '../../assets/api/musicalData';
import { useState } from 'react';

const ListPage = () => {
    const [data, setData] = useState(musicalData);
    const [showStatus, setShowStatus] = useState(null);

    const onSearch = (text) => {
        const result = musicalData.filter((item) => item.title.includes(text));
        setData(result);
    };

    const onSort = (value) => {
        if (value) {
            const newData = [...data].sort((a, b) => (a[value] > b[value] ? 1 : -1));
            setData(newData);
        }
    };

    return (
        <>
            <Header />
            <h2>작품 리스트</h2>
            <FilterBar
                showStatus={showStatus}
                setShowStatus={setShowStatus}
                onSort={onSort}
                onSearch={onSearch}
            />
            <MusicalList
                data={data.filter((item) =>
                    showStatus === null ? true : item.status === showStatus
                )}
            />
            <Footer />
        </>
    );
};

export default ListPage;
