import MusicalItem from '../musicalItem/MusicalItem';
import './style.css';

const MusicalList = ({ data }) => {
    return (
        <ul className="musicallist">
            {data.map((musical) => (
                <MusicalItem key={musical.id} musical={musical} />
            ))}
        </ul>
    );
};

export default MusicalList;
