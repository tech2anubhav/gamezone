const Loader2 = ({ size }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <img height={size ? size : 200} alt="loading" src="/loader.gif" />
  </div>
);

export default Loader2;
