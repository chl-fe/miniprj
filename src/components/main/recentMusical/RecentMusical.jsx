import { Link } from 'react-router-dom';
import './style.css';

const RecentMusical = () => {
    return (
        <div className="main_musical">
            <div className="inner">
                <div className="title">
                    <h2>공연중인 작품</h2>
                    <div className="more">
                        <Link to="/list">
                            <p>더보기</p>
                            <img src="/images/icon_arrow.png" alt="더보기 버튼" />
                        </Link>
                    </div>
                </div>
                <ul>
                    <li>
                        <img src="/images/ing01.png" alt="" />
                    </li>
                    <li>
                        <img src="/images/ing02.png" alt="" />
                    </li>
                    <li>
                        <img src="/images/ing03.png" alt="" />
                    </li>
                    <li>
                        <img src="/images/ing04.png" alt="" />
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default RecentMusical;
