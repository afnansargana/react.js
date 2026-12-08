import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            try {
                const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`;

                let response = await fetch(url);

                if (!response.ok) {
                    response = await fetch(
                        `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
                    );
                }

                if (!response.ok) {
                    throw new Error("Currency API request failed");
                }

                const result = await response.json();
                setData(result[currency] || {});

            } catch (error) {
                console.error("Currency API Error:", error);
                setData({});
            }
        };

        fetchData();
    }, [currency]);

    return data;
}

export default useCurrencyInfo;