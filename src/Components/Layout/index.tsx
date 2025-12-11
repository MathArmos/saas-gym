import Sidebar from "../../Components/Sidebar";
import { Outlet } from "react-router-dom";
import { LayoutContainer, ContentArea } from "./style";


export default function Layout() {
  return (
    <LayoutContainer>
      <Sidebar />

      <ContentArea>
        <Outlet />
      </ContentArea>
    </LayoutContainer>
  );
}
