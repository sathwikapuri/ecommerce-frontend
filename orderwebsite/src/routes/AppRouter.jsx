import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import Login from "../Pages/auth/Login";
import OrderManagement from "../Pages/order/OrderManagement";
import {MenuItemManagement} from "../Pages/menu/MenuItemManagement";
import Cart from "../Pages/cart/Cart";
import {Checkout} from "../Pages/cart/Checkout";
import Register from "../Pages/auth/Register";
import OrderConfirmation from "../Pages/order/OrderConfirmation";
import { ROLES,ROUTES } from "../utility/constants";
import MenuItemDetails from "../Pages/menu/MenuItemDetails";
import RoleBasedRoutes from "./RoleBasedRoutes";

const AppRoutes = () => (
   <Routes>
    <Route path={ROUTES.HOME} element={<Home />} />
    <Route path={ROUTES.LOGIN} element={<Login />} />
    <Route path={ROUTES.REGISTER} element={<Register />} />
    <Route path={ROUTES.MENU_DETAIL} element={<MenuItemDetails />} />
    <Route path={ROUTES.ORDER_MANAGEMENT} element={<OrderManagement />} />
    <Route
      path={ROUTES.MENU_MANAGEMENT}
      element={
        <RoleBasedRoutes allowedRoles={[ROLES.ADMIN]}>
          <MenuItemManagement />
        </RoleBasedRoutes>
      }
    />
    <Route
      path={ROUTES.CART}
      element={
        <RoleBasedRoutes>
          <Cart />
        </RoleBasedRoutes>
      }
    />
    <Route path={ROUTES.CHECKOUT} element={<Checkout />} />
    <Route path={ROUTES.ORDER_CONFIRMATION} element={<OrderConfirmation />} />
  </Routes>
);
export default AppRoutes;