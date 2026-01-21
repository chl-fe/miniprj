import { useState } from 'react';
import './style.css';

const MusicalItem = ({ musical }) => {
    const { id, title, status, period, theater, posterUrl, isWishlisted } = musical;
    const [liked, setLiked] = useState(isWishlisted);
    const clicklike = () => setLiked((prev) => !prev);

    return (
        <li className="musicalitem">
            <img src={posterUrl} alt="" />
            <div className="info">
                <h3>{title}</h3>
                <div className="heart">
                    <div className="txt">
                        <p>{period}</p>
                        <em>{theater}</em>
                    </div>
                    <div className={liked ? 'img on' : 'img'} onClick={clicklike}></div>
                </div>
            </div>
            <span className="badge">{status ? '공연중' : '공연예정'}</span>
        </li>
    );
};

export default MusicalItem;
