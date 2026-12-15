
import { createContext, useContext, useEffect, useState } from "react";
import { getCities } from "../services/cityService";

const CityContext = createContext();

export const CityProvider = ({ children }) => {
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState(
        localStorage.getItem("selectedCity") || ""
    );
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCities = async () => {
            try {
                const data = await getCities();
                setCities(data);

                if (!localStorage.getItem("selectedCity") && data.length > 0) {
                    setSelectedCity(data[0]);
                }
            } catch (error) {
                console.error("Failed to fetch cities:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCities();
    }, []);

    useEffect(() => {
        if (selectedCity) {
            localStorage.setItem("selectedCity", selectedCity);
        }
    }, [selectedCity]);

    return (
        <CityContext.Provider
            value={{ cities, selectedCity, setSelectedCity, loading }}
        >
            {children}
        </CityContext.Provider>
    );
};

export const useCity = () => useContext(CityContext);
