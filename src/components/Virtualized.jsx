import { List } from 'react-virtualized';

const Virtualized = () => {
  const dataList = Array.from({ length: 1000 }, (v, i) => `Item ${i}`);
  
  const rowRenderer = ({ index, key, style }) => (
    <div
      key={key}
      style={{
        ...style,
        backgroundColor: index % 2 === 0 ? "#f0f0f0" : "#e0e0ff",
        padding: "4px 8px",
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {dataList[index]}
    </div>
  );

  return (
    <>
      <span>Virtualized works!!</span>
      <div className="h-[400px] w-[200px]">
        <List
          height={400}
          width={200}
          rowCount={dataList.length}
          rowHeight={25}
          rowRenderer={rowRenderer}
        />
      </div>
    </>
  );
};

export default Virtualized;