export default function Divider({ text = "OR" }) {
    return (
        <div className="flex items-center justify-center my-4">
            <span className="text-sm text-text-gray font-medium">{text}</span>
        </div>
    );
}
