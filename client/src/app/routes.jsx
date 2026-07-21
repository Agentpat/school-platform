import {
    Routes as RouterRoutes,
    Route,
    Navigate
} from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";

import SchoolHome from "../pages/public/SchoolHome";

import Dashboard from "../pages/dashboard/Dashboard";


const Routes = () => {

    return (

        <RouterRoutes>

            <Route
                path="/"
                element={
                    <Navigate to="/demo-school" />
                }
            />

            <Route
                path="/:schoolSlug"
                element={<PublicLayout />}
            >

                <Route
                    index
                    element={<SchoolHome />}
                />

            </Route>


            <Route
                path="/dashboard"
                element={<Dashboard />}
            />

        </RouterRoutes>

    );

};


export default Routes;