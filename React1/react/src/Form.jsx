function handelFormSubmit(event) {
  event.preventDefault();
  console.log("Form is submitted");
}

export default function Form() {
  return (
    <form onSubmit={handelFormSubmit}>
      <input placeholder="Write something" />
      <button>Submit</button>
    </form>
  );
}
