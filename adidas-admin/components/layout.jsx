import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";
import { useState } from "react";
export default function Layout({children}){
     const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return(
        <>
        <Header onMenuClick={() => setIsSidebarOpen(prev => !prev)} />
        <main>{children}</main>
        <Sidebar isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)} />
        </>
    )
}