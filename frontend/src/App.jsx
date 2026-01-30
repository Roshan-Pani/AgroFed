import routers from "./router/AppRounting";
import { RouterProvider } from "react-router-dom";

export default function App() {
  return <RouterProvider router={routers} />;
}
