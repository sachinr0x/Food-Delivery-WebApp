import { CDN_URL } from "../Constants/constants";

const CategoryItems = (props) => {
  const { category, showItems, setShowIndex, quantities, changeQuantity } =
    props;

  const handleClick = () => {
    setShowIndex?.();
  };

  return (
    <div className="category-items-container">
      <section
        className="category-info"
        onClick={handleClick}
      >
        <h2>
          {category.title} ({category?.itemCards?.length ?? 0})
        </h2>
        <span>{showItems ? "⬆️" : "⬇️"}</span>
      </section>
      {showItems && (
        <section className="category-items-list">
          <ul>
            {(category.itemCards ?? []).map((dishCard) => {
              const dish = dishCard?.card?.card?.info ?? dishCard?.card?.info;

              if (!dish) return null;

              const price =
                dish.price ??
                dish.defaultPrice ??
                dish.variantsV2?.pricingModels?.[0]?.price;
              const quantity = quantities[dish.id] ?? 0;

              return (
                <li key={dish.id} className="dish-row">
                  <div className="dish-details">
                    {dish.imageId && (
                      <img src={CDN_URL + dish.imageId} alt={dish.name} />
                    )}
                    <div>
                      <div>{dish.name}</div>
                      <div className="dish-price">
                        {price != null ? `₹${price / 100}` : "Price unavailable"}
                      </div>
                    </div>
                  </div>
                  <div
                    className="dish-quantity"
                    role="group"
                    aria-label={`Quantity for ${dish.name}`}
                  >
                    <button
                      type="button"
                      aria-label={`Remove one ${dish.name}`}
                      disabled={quantity === 0}
                      onClick={() => changeQuantity(dish.id, -1)}
                    >
                    </button>
                    <output>{quantity}</output>
                    <button
                      type="button"
                      aria-label={`Add one ${dish.name}`}
                      onClick={() => changeQuantity(dish.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
};

export default CategoryItems;

