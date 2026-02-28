import Sidebar from "../../Components/Sidebar";
import Header from "../../Components/Header";
import { Outlet } from "react-router-dom";
import { LayoutContainer, ContentColumn, ContentArea } from "./style";

export default function Layout() {
  return (
    <LayoutContainer>
      <Sidebar />

      <ContentColumn>
        <Header />
        <ContentArea>
          <Outlet />
        </ContentArea>
      </ContentColumn>
    </LayoutContainer>
  );
}
