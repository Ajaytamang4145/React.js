import { useState } from "react";
import "./comment.css";
import CommentsForm from "./commentsForm";

export default function Comment() {
  let [comments, setComments] = useState([
    {
      username: "@Ak",
      remark: "great job",
      rating: 4,
    },
  ]);

  return (
    <div>
      <h3>All Comments</h3>
      <div className="comment">
        <span>{comments[0].remark}</span>
        &nbsp;
        <span>(rating ={comments[0].rating})</span>
        <p>- {comments[0].username}</p>
      </div>
      <hr />
      <hr />
      <CommentsForm addNewComments={addNewComments} />
    </div>
  );
}
