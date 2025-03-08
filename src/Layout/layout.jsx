import { SidebarWithLogo } from "@/components/custom/sidebar";
import { Box, Flex, Spinner } from "@chakra-ui/react";
import { Outlet, useLocation } from "react-router-dom";

// instead of adding the Sidebar component to every page, we can add it only once to the PageLayout component and wrap the children with it. This way, we can have a sidebar on every page except the AuthPage.

const PageLayout = ({ children }) => {
    const { pathname } = useLocation();
    // const [user, loading] = useAuthState(auth);
    const loading = false;
    const user = localStorage.getItem("user");
    const canRenderSidebar = pathname !== "/login" &&  pathname !== "/register" && user;
    const canRenderNavbar = !user && pathname !== "/login" &&  pathname !== "/register";

    // const checkingUserIsAuth = !user && loading;
    // if (checkingUserIsAuth) return <PageLayoutSpinner />;

    return (
        <Flex className="bg-white/90 h-screen">
        {/* <Flex className="bg-white/90 h-screen overflow-hidden"> */}
            {/* sidebar on the left */}
            {canRenderSidebar ? (
                <Box className="fixed mt-4 w-8 md:w-80 z-50">
                    <SidebarWithLogo />
                </Box>
            ) : null}
            {/* Navbar */}
            {canRenderNavbar ? <div>Navbar</div> : null}
            {/* the page content on the right */}
            <Box className={`flex-1 h-full  items-center overflow-y-autop-4 scroll-smooth mt-24 ${canRenderSidebar ? "ml-20 md:ml-80" : ""}`}>
                {children || <Outlet />}
            </Box>
        </Flex>
    );
};

export default PageLayout;

const PageLayoutSpinner = () => {
    return (
        <Flex flexDir='column' h='100vh' alignItems='center' justifyContent='center'>
            <Spinner size='xl' />
        </Flex>
    );
};