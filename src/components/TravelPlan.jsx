import { useState } from "react";
import PlaceTree from "./PlaceTree";
import { initialTravelPlan } from "../data/places-normalize.js";
const TravelPlan = () => {
  const [plan, setPlan] = useState(initialTravelPlan);
  const root = plan[0];
  const planetIds = root.childIds;

  const handleComplete = (parentId, childId) => {
    const parent = plan[parentId];
    const nextParent = {
      ...parent,
      childIds: parent.childIds.filter(ids => ids !== childId)
    };
    setPlan({
      ...plan,
      [parentId]: nextParent
    });
  };

  return (
    <>
      <h2>Places to visit</h2>
      <ol className="list-decimal ml-5">
        {planetIds.map(placeId => {
          return (
            <PlaceTree
              key={placeId}
              id={placeId}
              placesById={plan}
              onComplete={handleComplete}
              parentId={0}
            />
          );
        })}
      </ol>
    </>
  );
};

export default TravelPlan;
