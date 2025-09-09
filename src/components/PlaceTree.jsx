const PlaceTree = ({ id, placesById, parentId, onComplete }) => {
  const place = placesById[id];

  const childIds = place.childIds;

  return (
    <li>
      {place.title}
      <button
        onClick={() => onComplete(parentId, id)}
        className="m-2 border-2 border-gray-600 px-2 py-1 bg-gray-300 rounded-sm"
      >
        complete
      </button>
      <ol className="list-decimal ml-5">
        {childIds.map(childIds => {
          return (
            <PlaceTree
              key={childIds}
              id={childIds}
              placesById={placesById}
              onComplete={onComplete}
              parentId={id}
            />
          );
        })}
      </ol>
    </li>
  );
};

export default PlaceTree;
