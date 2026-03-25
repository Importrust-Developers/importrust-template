import { useMediaQuery } from 'react-responsive';

export const useBreakpoint = () => ({
    isMobile: useMediaQuery({ maxWidth: 767 }),
    isTablet: useMediaQuery({ minWidth: 768, maxWidth: 1023 }),
    isDesktop: useMediaQuery({ minWidth: 1024 }),
});
