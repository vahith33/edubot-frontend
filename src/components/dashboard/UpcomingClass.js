const upcomingClasses = [
    {
        name: "Cloud Computing Essentials",
        time: "5:30pm",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
            </svg>
        ),
        color: "bg-orange-100 text-orange-600",
    },
    {
        name: "Mobile App Development Trends",
        time: "2:8pm",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: "bg-green-100 text-green-600",
    },
];

export default function UpcomingClass() {
    return (
        <div>
            {/* Header */}
            <h3 className="text-lg font-bold text-text-dark mb-4">
                Upcoming Class
            </h3>

            {/* Cards */}
            <div className="space-y-3">
                {upcomingClasses.map((cls, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-300 cursor-pointer group"
                    >
                        <div
                            className={`w-12 h-12 ${cls.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                        >
                            {cls.icon}
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-text-dark">
                                {cls.name}
                            </h4>
                            <p className="text-xs text-text-gray mt-0.5">
                                {cls.time}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
