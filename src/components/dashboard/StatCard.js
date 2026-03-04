export default function StatCard({ title, count, icon, color }) {
    const colorMap = {
        blue: {
            bg: "bg-blue-50",
            iconBg: "bg-primary",
            text: "text-primary",
            border: "border-blue-100",
        },
        purple: {
            bg: "bg-purple-50",
            iconBg: "bg-purple-600",
            text: "text-purple-600",
            border: "border-purple-100",
        },
        indigo: {
            bg: "bg-indigo-50",
            iconBg: "bg-indigo-600",
            text: "text-indigo-600",
            border: "border-indigo-100",
        },
    };

    const colors = colorMap[color] || colorMap.blue;

    return (
        <div
            className={`${colors.bg} border ${colors.border} rounded-xl p-5 flex items-center justify-between hover:shadow-md transition-all duration-300 group cursor-pointer`}
        >
            <div>
                <h3 className={`text-base font-semibold ${colors.text}`}>
                    {title}
                </h3>
                <p className="text-2xl font-bold text-text-dark mt-1">
                    {count.toLocaleString()}
                </p>
            </div>
            <div
                className={`w-11 h-11 ${colors.iconBg} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
            >
                {icon}
            </div>
        </div>
    );
}
