/* creating the routing for the application so that the actual logic not get mixed with the routing logic*/
import {createBrowserRouter} from "react-router-dom";

import AppLayout from "../layouts/AppLayout.jsx";

import DashBoard from "../pages/Dashboard/Dashboard.jsx";
import CropStaus from "../pages/CropStatus/CropStatus.jsx";
import Graphs from "../pages/Graphs/Graphs.jsx";
import Guide from "../pages/Guide/Guide.jsx";
import NotFound from "../pages/NotFound.jsx";
import History from "../pages/History/History.jsx";
import Profile from "../pages/Profile/Profile.jsx";
import Purchase from "../pages/Purchase/Purchase.jsx";
import Sensors from "../pages/Sensors/Sensors.jsx";
import Settings from "../pages/ServicePages/Settings.jsx";
import Support from "../pages/ServicePages/Support.jsx";
import CustomerContact from "../pages/ServicePages/CustomerContact.jsx";
import Feedback from "../pages/ServicePages/Feedback.jsx";
import Logout from "../pages/ServicePages/Logout.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout/>,
        children: [
            /* default route
            { index: true, element: <Home /> },*/

            {path: "dashboard", element: <DashBoard/>},
            {path: "cropstatus", element: <CropStaus/>},
            {path: "graphs", element: <Graphs/>},
            {path: "guide", element: <Guide/>},
            {path: "history", element: <History/>},
            {path: "purchase", element: <Purchase/>},
            {path: "sensors", element: <Sensors/>},
        ],  
    },
    {path: "/profile", element: <Profile/>},
    {path: "/settings", element: <Settings/>},
    {path: "/support", element: <Support/>},
    {path: "/contact", element: <CustomerContact/>},
    {path: "/feedback", element: <Feedback/>},
    {path: "/logout", element: <Logout/>},
]);


export default router;

