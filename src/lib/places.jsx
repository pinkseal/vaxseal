import { createContext, useContext } from "react";
import { PLACES } from "../data/places.js";

// Places with admin corrections applied; provided by App.
export const PlacesContext = createContext(PLACES);
export const usePlaces = () => useContext(PlacesContext);
