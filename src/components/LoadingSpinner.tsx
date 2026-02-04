import { Loader2 } from 'lucide-react';

const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            <p className="mt-4 text-gray-600 font-medium">Loading...</p>
        </div>
    );
};

export default LoadingSpinner;
