import { Navbar } from "./components/Navbar";
import { Route, Switch, useLocation } from "wouter";
import { WelcomePage } from "./pages/Welcome";
import { LoginPage } from "./pages/Login";
import { SignupPage } from "./pages/Signup";
import { HomePage } from "./pages/Home";
import { UnitsPage } from "./pages/Units";
import { RentsPage } from "./pages/Rents";
import { CarsPage } from "./pages/Cars";
import { UserInfoPage } from "./pages/UserInfo";

export const AppLayout = () => {
  const [location] = useLocation()
  const hideNavbar = ["/", "/login", "/signup"];
  return (
    <>
    {!hideNavbar.includes(location) && <Navbar />}
      <Switch>
        <Route path={"/"} component={WelcomePage} />
        <Route path={"/login"} component={LoginPage} />
        <Route path={"/signup"} component={SignupPage} />
        <Route path={"/home"} component={HomePage} />
        <Route path={"/units"} component={UnitsPage} />
        <Route path={"/rents"} component={RentsPage} />
        <Route path={"/cars"} component={CarsPage} />
        <Route path={"/userinfo"} component={UserInfoPage} />
      </Switch>
    </>
  );
};
