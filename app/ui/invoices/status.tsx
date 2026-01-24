import clsx from "clsx";

// status is a props/params 
const InvoiceStatus = ({status}: {status:string}) => {
return(
    <div>
    <span
    className={clsx(
        // Global styles that you want on component no matter what
        'inline-flex items-center rounded-full px-2 py-1 text-sm',
        // toggled status when status value changes 
        {
            'bg-gray-100 text-gray-500': status === 'pending',
            'bg-green-500 text-white': status === 'paid',
        }
    )}
    >Hello</span>
    </div>
)

}

export default InvoiceStatus;