"use client";


import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from "axios";
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import tz from 'dayjs/plugin/timezone';
import currencyjs from 'currency.js';
import { toast } from 'sonner';

dayjs.extend(utc);
dayjs.extend(tz);

export interface FormatSettings {
    dateFormat: string;
    timeFormat: string;
    currency: string;
    timezone: string;
    financialYear?: string;
}

export interface SettingsContextValue {
    orgSettings: FormatSettings | null;
    userPreferences: Partial<FormatSettings> | null;
    setOrgSettings: React.Dispatch<React.SetStateAction<FormatSettings | null>>;
    setUserPreferences: React.Dispatch<React.SetStateAction<Partial<FormatSettings> | null>>;
    loading: boolean; // ← add this
}

export const useSettings = (): SettingsContextValue => {
    const context = useContext(SettingsContext);
    if (!context) throw new Error('useSettings must be used within SettingsProvider');
    return context;
};

export const useFormatters = () => {

    const { orgSettings, userPreferences } = useSettings();

    const merged = {
        // dateFormat: userPreferences?.dateFormat || orgSettings?.dateFormat,
        // timeFormat: userPreferences?.timeFormat || orgSettings?.timeFormat,
        // currency: userPreferences?.currency || orgSettings?.currency,
        // timezone: userPreferences?.timezone || orgSettings?.timezone,
        // financialYear: userPreferences?.financialYear || orgSettings?.financialYear || 'Apr-Mar',

        dateFormat: orgSettings?.dateFormat,
        timeFormat: orgSettings?.timeFormat,
        currency: orgSettings?.currency,
        timezone: orgSettings?.timezone,
        financialYear: orgSettings?.financialYear

    };

    // Date formatter
    const formatDate = (date: Date | string | number) => {
        return dayjs(date).tz(merged.timezone).format(merged.dateFormat);
    };

    // Time formatter
    const formatTime = (date: Date | string | number) => {
        return dayjs(date).tz(merged.timezone).format(merged.timeFormat);
    };

    // DateTime formatter
    const formatDateTime = (date: Date | string | number) => {
        return dayjs(date).tz(merged.timezone).format(`${merged.dateFormat} ${merged.timeFormat}`);
    };

    // Currency formatter
    const formatCurrency = (value: number) => {
        // Ensure currency is never undefined by providing a default e.g. 'USD'
        const currencyCode = merged.currency || 'INR';

        return currencyjs(value, { symbol: getCurrencySymbol(currencyCode) }).format();
    };

    // Helper to map currency code to symbol (basic example)
    const getCurrencySymbol = (code: string) => {
        const symbols: Record<string, string> = {
            USD: '$',
            EUR: '€',
            INR: '₹',
            GBP: '£',
        };
        return symbols[code] || code;
    };


    return {
        formatDate,
        formatTime,
        formatDateTime,
        formatCurrency,
        settings: merged,
    };

}

export const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const [orgSettings, setOrgSettings] = useState<FormatSettings | null>(null);
    const [userPreferences, setUserPreferences] = useState<Partial<FormatSettings> | null>(null);
    const [loading, setLoading] = useState(true);

    
    const fetchContactInfo = async () => {
        try {
            const path = `${process.env.NEXT_PUBLIC_API_URL}/organizational-profile/fetchOrganizationProfile`;

            const response = await axios.get(path, {
                withCredentials: true,
                headers: { "X-API-KEY": "Asset@2024" },
            });

            const { status, data } = response;



            if (status === 200 && data?.status === "success") {
                return data.data; // ✅ <- actual organization profile object
            } else {
                toast.error(data?.message || "Failed to fetch organizational profile data.");
                return null;
            }
        } catch (error: any) {
            const errorMessage =
                error.response?.data?.message ||
                "An unexpected error occurred while fetching contact information.";
            console.error("FetchContactInfo Error:", error);
            toast.error(errorMessage);
            return null;
        }
    };

    useEffect(() => {
        const loadSettings = async () => {
            setLoading(true);
            // Fetch organization settings from API
            const orgSettings = await fetchContactInfo();
            if (orgSettings) {
                setOrgSettings({
                    dateFormat: orgSettings.dateFormat || 'DD/MM/YYYY',          // "DD/MM/YYYY"
                    timeFormat: orgSettings.timeFormat || "HH:mm", // fallback if missing
                    currency: orgSettings.baseCurrency || 'USD',           // map baseCurrency -> currency
                    timezone: orgSettings.timeZone || 'UTC',                // map timeZone -> timezone
                    financialYear: orgSettings.financialYear
                });
            }
        }
        //Later: fetch user preferences (optional override)
        loadSettings();
    }, []);
    

    return (
        <>
        <SettingsContext.Provider value={{ orgSettings, userPreferences, setOrgSettings, setUserPreferences }}>
           {children}
        </SettingsContext.Provider>
       </>
    )
}
