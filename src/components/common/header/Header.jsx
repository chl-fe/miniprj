import { Link } from 'react-router-dom';
import './style.css';

const Header = () => {
    return (
        <header id="header">
            <div className="inner">
                <h1>
                    <Link to="/">
                        <img src="/images/logo_b.png" alt="Musical Archive" />
                    </Link>
                </h1>
                <nav className="nav">
                    <ul className="gnb">
                        <li>
                            <Link to="/list">작품리스트</Link>
                        </li>
                        <li>
                            <Link to="/record">관람기록</Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
