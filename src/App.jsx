import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "./index.css";
import { Toaster } from "react-hot-toast";

export default function App() {
    return (
        <>
            <Toaster position="top-right" reverseOrder={false} />
            <RouterProvider router={router} />
        </>
    );
}
