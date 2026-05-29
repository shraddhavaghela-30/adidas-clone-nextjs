import { useEffect, useCallback } from "react";
import { useRouter } from "next/router";

export const useAutoLogout = () => {
    const router = useRouter()

    useEffect(() => {
        const loginDate = new Date().getDate();

        const interval = setInterval(() => {

            const currentDate = new Date().getDate();

            if (currentDate !== loginDate) {

                localStorage.removeItem("adminToken");
                localStorage.removeItem("user_id");

                router.replace("/login");
            }

        }, 1000);

        return () => clearInterval(interval);
}, [router])
}