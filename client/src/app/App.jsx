import {
    BrowserRouter
} from "react-router-dom";

import Routes from "./routes";

import {
    SchoolProvider
} from "../context/SchoolContext";



const App = () => {


return (

    <BrowserRouter>

        <SchoolProvider>

            <Routes />

        </SchoolProvider>


    </BrowserRouter>

);


};


export default App;