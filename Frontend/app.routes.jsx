import {createBrowserRouter} from "react-router";
import OpeningPage from "./src/pages/OpeningPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <OpeningPage/>
    }
])