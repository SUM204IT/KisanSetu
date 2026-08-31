import {createBrowserRouter} from "react-router";
import OpeningPage from "./src/pages/OpeningPage";
import OperatorHome from "./src/pages/operatorHome";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <OpeningPage/>
    },
    {
        path: "/operator",
        element: <OperatorHome/>
    }
])