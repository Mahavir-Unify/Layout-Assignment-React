import Sidebar from "./Components/Sidebar.tsx";
import Navbar from "./Components/Navbar.tsx";
import Row from "./Components/Row.tsx";

const App = () => {
  return (
    <div className="h-screen flex">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="p-4 flex flex-col">
          {Array.from({ length: 8 }).map((_, index) => (
            <Row key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
