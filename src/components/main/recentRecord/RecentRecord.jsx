import { Link } from 'react-router-dom';
import './style.css';

const RecentRecord = () => {
    return (
        <div className="main_record">
            <div className="inner">
                <div className="title">
                    <h2>최근 본 작품</h2>
                    <div className="more">
                        <Link to="/record">
                            <p>더보기</p>
                            <img src="/images/icon_arrow.png" alt="더보기 버튼" />
                        </Link>
                    </div>
                </div>
                <ul>
                    <li>
                        <img src="/images/watched01.png" alt="" />
                    </li>
                    <li>
                        <img src="/images/watched02.png" alt="" />
                    </li>
                    <li>
                        <img src="/images/watched03.png" alt="" />
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default RecentRecord;
