import RecordForm from '../recordForm/RecordForm';
import RecordItem from '../recordItem/RecordItem';
import './style.css';

const RecordList = ({ data, onDel, onAdd }) => {
    return (
        <div className="inner">
            <div className="title">
                <h2>관람 기록</h2>
                <div className="write">
                    <p>글쓰기</p>
                    <img src="/images/icon_arrow.png" alt="글쓰기 버튼" />
                </div>
            </div>
            <ul>
                {data.map((record) => (
                    <RecordItem key={record.id} record={record} onDel={onDel} />
                ))}
            </ul>
            <RecordForm onAdd={onAdd} />
        </div>
    );
};

export default RecordList;
