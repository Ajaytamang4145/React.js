function Msg({ userName, textColor }) {
  let color = { backgroundColor: textColor };
  return (
    <div style={color}>
      <h1>Hello: {userName}</h1>
    </div>
  );
}

export default Msg;
