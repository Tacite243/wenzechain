import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}
