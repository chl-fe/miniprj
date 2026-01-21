import Footer from '../../components/common/footer/Footer';
import Header from '../../components/common/header/Header';
import RecordList from '../../components/record/recordList/RecordList';
import './style.css';
import recordData from '../../assets/api/recordData';
import { useState } from 'react';

const reviewImages = [
    '/images/review04.png',
    '/images/review05.png',
    '/images/review06.png',
    '/images/review07.png',
    '/images/review08.png',
    '/images/review09.png',
    '/images/review10.png',
    '/images/review11.png',
    '/images/review12.png',
];

const RecordPage = () => {
    const [data, setData] = useState(recordData);

    //삭제
    const onDel = (id) => {
        setData(data.filter((item) => item.id !== id));
    };
    const getRandomImage = () => {
        const index = Math.floor(Math.random() * reviewImages.length);
        return reviewImages[index];
    };
    //추가
    const onAdd = (obj) => {
        setData((prev) => [
            ...prev,
            {
                ...obj,
                imgUrl: getRandomImage(),
            },
        ]);
    };

    return (
        <>
            <Header />
            <RecordList data={data} onDel={onDel} onAdd={onAdd} />
            <Footer />
        </>
    );
};

export default RecordPage;
