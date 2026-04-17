import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#e3f2fd",
        borderBottom: "1px solid #ddd"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          padding: "10px 0"
        }}
      >
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/add">Add Employee</Link>
        <Link style={linkStyle} to="/insights">Insights</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  marginRight: "20px",
  textDecoration: "none",
  color: "#333",
  fontWeight: "500",
  fontSize: "15px"
};

export default Navbar;