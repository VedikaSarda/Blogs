export default function Button({
    children,
    type ='button',
    bgColor ='bg-blue-600',
    textColor = 'text-white',
    className="",
    ...probs
}){
return (
    <button className={`px-4 py-2 roundrd-lg ${bgColor} ${className} ${textColor}`} {...probs}>
        {children}
    </button>
)
}