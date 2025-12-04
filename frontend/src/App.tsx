import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <AppRoutes />
      </div>
    </>
  );
}

export default App;
