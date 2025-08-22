import AuthHomePage from "../components/HomePage/AuthHomePage";
import UnAuthHomePage from "../components/HomePage/UnAuthHomePage";
function HomePage() {
  return (
    <div>
      <UnAuthHomePage/>
      <AuthHomePage />
    </div>
  );
}

export default HomePage;
