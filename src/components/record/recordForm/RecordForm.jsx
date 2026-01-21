import { useRef, useState } from 'react';
import './style.css';

const RecordForm = ({ onAdd }) => {
    const nameRef = useRef(null);
    const [obj, setObj] = useState({
        title: '',
        watchedDate: '',
        theater: '',
        rating: '',
        // imgUrl: '',
        review: '',
    });

    const { title, watchedDate, theater, rating, imgUrl, review } = obj;

    const changeInput = (e) => {
        const { name, value } = e.target;
        setObj({ ...obj, [name]: value });
    };
    const onSubmit = (e) => {
        e.preventDefault();
        if (
            !title.trim() ||
            !watchedDate.trim() ||
            !theater.trim() ||
            !rating.trim() ||
            !review.trim()
        )
            return;
        onAdd({
            ...obj,
            id: Date.now(),
        });
        setObj({
            title: '',
            watchedDate: '',
            theater: '',
            rating: '',
            // imgUrl: '',
            review: '',
        });
        nameRef.current.focus();
    };

    return (
        <form className="addrecord" onSubmit={onSubmit}>
            <div className="left">
                <p>
                    <label htmlFor="">작품명 </label>
                    <input
                        type="text"
                        name="title"
                        value={title}
                        ref={nameRef}
                        onChange={changeInput}
                    />
                </p>
                <p>
                    <label htmlFor="">관람일</label>
                    <input
                        type="text"
                        name="watchedDate"
                        value={watchedDate}
                        onChange={changeInput}
                    />
                </p>
                <p>
                    <label htmlFor="">공연장</label>
                    <input type="text" name="theater" value={theater} onChange={changeInput} />
                </p>
                <p>
                    <label htmlFor="">평점 </label>
                    <input type="text" name="rating" value={rating} onChange={changeInput} />
                </p>
                {/* <p>
                    <label htmlFor="">이미지 </label>
                    <input type="text" name="imgUrl" value={imgUrl} onChange={changeInput} />
                </p> */}
            </div>
            <div className="recform">
                <div className="rec">후기</div>

                <div className="rec-content">
                    <textarea name="review" value={review} onChange={changeInput}></textarea>
                    <button type="submit">추가</button>
                </div>
            </div>
        </form>
    );
};

export default RecordForm;
