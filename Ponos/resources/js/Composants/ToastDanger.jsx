import { TriangleAlert } from 'lucide-react';
import { X } from 'lucide-react';

export function ToastDanger({ message, clickCallBack })
{

return (
    <div id="toast-danger" className="z-10 fixed top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex items-center w-full max-w-xs p-4 mb-4 text-gray-500 bg-noir rounded-lg shadow-md dark:text-gray-400 dark:bg-gray-800" role="alert">
        <div className="inline-flex items-center justify-center shrink-0 w-8 h-8 text-red-500 bg-red-100 rounded-lg dark:bg-red-800 dark:text-red-200">
            <TriangleAlert />
        </div>
        <div className="ms-3 text-lg text-fond font-normal">{message}</div>
        <button type="button" className="ms-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700" data-dismiss-target="#toast-danger" aria-label="Close"
        onClick={(e) => clickCallBack(e) }>
            <X/>
        </button>
    </div>
);
}