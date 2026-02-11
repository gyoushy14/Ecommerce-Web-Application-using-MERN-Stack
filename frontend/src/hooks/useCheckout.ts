import { useRef, useEffect } from 'react';

export const useCheckout = () => {
    const isMounted = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);

    const checkout = async () => {
        console.log('Processing checkout...');
    };

    return checkout;
};
