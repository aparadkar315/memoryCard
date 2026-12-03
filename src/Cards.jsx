export function Cards({ cardData, handleClick }) {
  return (
    <div className="cardsContainer">
      {cardData.map((item) => {
        const name = item.name;
        const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
        return (
          <div
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="card"
          >
            <img
              src={item.pictureUrl}
              width="150"
              alt={`${item.name}'s picture`}
            />
            {capitalizedName}
          </div>
        );
      })}
    </div>
  );
}
