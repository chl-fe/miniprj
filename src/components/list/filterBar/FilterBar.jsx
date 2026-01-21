import { useState } from 'react';
import './style.css';

const FilterBar = ({ showStatus, setShowStatus, onSort, onSearch }) => {
    const [text, setText] = useState('');
    const onSubmit = (e) => {
        e.preventDefault();
        onSearch(text);
    };
    const changeInput = (e) => {
        const { value } = e.target;
        setText(value);
    };
    const onSelect = (e) => {
        e.preventDefault();
        const { value } = e.target;
        onSort(value);
    };

    return (
        <div id="filterbar">
            <div className="inner">
                <form className="search" onSubmit={onSubmit}>
                    <div className="search-box">
                        <input
                            type="text"
                            name="text"
                            id=""
                            placeholder="작품명을 검색하세요"
                            value={text}
                            onChange={changeInput}
                        />
                        <button type="submit">
                            <img src="./images/icon_search.png" alt="검색" />
                        </button>
                    </div>
                </form>
                <div className="right">
                    <div className="boolean">
                        <p>공연중 작품만 보기</p>
                        <div
                            className={`btn ${showStatus ? 'on' : ''}`}
                            onClick={() => setShowStatus(showStatus === true ? false : true)}
                        >
                            <div className="track">
                                <div className="thumb"></div>
                            </div>
                        </div>
                    </div>
                    <select className="sort" onChange={onSelect}>
                        <option value="">정렬</option>
                        <option value="title">이름순</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
