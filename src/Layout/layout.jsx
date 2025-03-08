import { SidebarWithLogo } from "@/components/custom/sidebar";
import { Box, Flex, Spinner } from "@chakra-ui/react";
import { Outlet, useLocation } from "react-router-dom";

// instead of adding the Sidebar component to every page, we can add it only once to the PageLayout component and wrap the children with it. This way, we can have a sidebar on every page except the AuthPage.

const PageLayout = ({ children }) => {
    const { pathname } = useLocation();
    // const [user, loading] = useAuthState(auth);
    const loading = false;
    const user = "Ak"
    const canRenderSidebar = pathname !== "/auth" && user;
    const canRenderNavbar = !user && !loading && pathname !== "/auth";

    const checkingUserIsAuth = !user && loading;
    if (checkingUserIsAuth) return <PageLayoutSpinner />;

    return (
        <Flex className="bg-white/90 h-screen">
        {/* <Flex className="bg-white/90 h-screen overflow-hidden"> */}
            {/* sidebar on the left */}
            {canRenderSidebar ? (
                <Box className="fixed mt-4 w-8 md:w-80">
                    <SidebarWithLogo />
                </Box>
            ) : null}
            {/* Navbar */}
            {canRenderNavbar ? <div>Navbar</div> : null}
            {/* the page content on the right */}
            <Box className="flex-1 h-full overflow-y-auto ml-8 md:ml-80 p-4 scroll-smooth">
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