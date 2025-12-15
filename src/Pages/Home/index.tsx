import React from "react";
import { MainContent, TitlePage } from "../../uikit";

function Home() {
    return (
        <MainContent>
            <TitlePage>Dashboard</TitlePage>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                height: '60vh',
                color: '#888',
                fontSize: '18px'
            }}>
                🚧 Dashboard em construção...
            </div>
        </MainContent>
    );
}

export default Home;
