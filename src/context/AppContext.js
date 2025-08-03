import { createContext } from "react";
import { DoctorsDetails } from "../components/DoctorsDetails";

export const AppContext = createContext()

const AppContextProvider = (props) => {
    const value = {DoctorsDetails}
    return (
        <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
    )
}
export default AppContextProvider