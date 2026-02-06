import axios from "axios";
import { useState} from "react";
import { Link } from "react-router";

function createEntry(stringId: string) {
    axios.get('http://localhost:8080/test/'+stringId).then(res => { console.log(res.data); }).catch(err => { console.error(err); });
}

const DataForm = () => {
  const [error, setError] = useState("");

  const handleSubmit = async (e: any) => {
    console.log("handleSubmit called");
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData);
    createEntry(data["dataTag"] as string);
  };

  return (
    <div className="authPage">
      <Link to="/">Home</Link>
      <div className="authContainer">
          <form onSubmit={handleSubmit}>
            <div className="formGroup">
              <button type="submit">Send Data To Mongo</button>
              <label htmlFor="dataTag">dataTag</label>
              <input
                type="text"
                placeholder="image"
                required
                name="dataTag"
                id="dataTag"
              />
            </div>
            {error && <p className="error">{error}</p>}
          </form>
      </div>
    </div>
  );
};

export default DataForm;