import './style.css';

const RecordItem = ({ record, onDel }) => {
    const { id, title, watchedDate, imgUrl, theater, rating, review } = record;

    return (
        <li className="inner">
            <div className="review-box">
                <img src={imgUrl} alt="" />
                <div className="txt">
                    <div className="info">
                        <p>작품명 : {title}</p>
                        <p>관람일 : {watchedDate}</p>
                        <p>공연장 : {theater}</p>
                        <p>평점 : {rating}</p>
                    </div>
                    <p className="record">후기 : {review}</p>
                </div>
                <img
                    src="./images/icon_delete.png"
                    alt="삭제"
                    className="del"
                    onClick={() => onDel(id)}
                />
            </div>
        </li>
    );
};

export default RecordItem;
