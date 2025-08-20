import { use, useState } from "react";

export default function CommentsForm({}) {
  let [formData, setFormData] = useState({
    username: "",
    remarks: "",
    rating: 5,
  });

  let handleInputChange = (event) => {
    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleSubmit = (event) => {
    console.log(formData);
    event.preventDefault();
    setFormData({
      username: "",
      remarks: "",
      rating: 5,
    });
  };

  return (
    <div>
      <h4>Give a Comment</h4>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">user Name</label>
        <input
          type="text"
          placeholder="username"
          value={formData.username}
          onChange={handleInputChange}
          id="username"
          name="username"
        />
        <br /> <br />
        <label htmlFor="remarks">Remarks</label>
        <textarea
          name="remarks"
          id="remarks"
          placeholder="add few remarks"
          value={formData.remarks}
          onChange={handleInputChange}
        >
          Remarks
        </textarea>
        <br /> <br />
        <label htmlFor="rating">Rating</label>
        <input
          type="number"
          placeholder="rating"
          min={1}
          max={5}
          value={formData.rating}
          onChange={handleInputChange}
          id="remark"
        />
        <br />
        <br />
        <button>Add Comments</button>
      </form>
    </div>
  );
}
