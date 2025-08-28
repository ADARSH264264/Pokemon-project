import { Link } from "react-router-dom";

function Pokemon({ name, image, id }) {
  return (
    <div className="pokemon">
      <Link to={`/pokemon/${id}`}> {/* Correct dynamic id */}
        <div>
          <div>{name}</div>
          <div>
            <img src={image} alt={name} style={{ width: "100px", height: "100px" }} />
          </div>
        </div>
      </Link>
    </div>
  );
}

export default Pokemon;
