import Sidebar from "../../Components/Sidebar";
import { Outlet } from "react-router-dom";
import { ContentArea, LayoutContainer } from "./style";

export default function Layout () {
    return (
    <LayoutContainer>
        <Sidebar>
            <ContentArea>
                <Outlet />
            </ContentArea>
        </Sidebar>
        
    </LayoutContainer>
    );
}