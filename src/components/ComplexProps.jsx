import { useState } from "react";

function UserProfileCard({ user, theme, actions }) {
    return (
        <div className={`w-full max-w-sm rounded-3xl border border-white/40 p-6 shadow-xl backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl ${theme.backgroundColor} ${theme.textColor}`}>
            <div className={`mb-4 flex h-20 w-20 items-center justify-center rounded-2xl text-4xl shadow-md ${theme.avatarBg}`}>{user.avatar}</div>
            <span className={`mb-5 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${theme.badgeBg}`}>{user.role}</span>
            {user.stats && (
                <div className="grid grid-cols-3 gap-3">
                    {Object.entries(user.stats).map(([key, value]) => (
                        <div key={key} className="rounded-2xl bg-white/50 px-3 py-4 text-center shadow-sm">
                            <div className="text-xl font-bold leading-none">{value}</div>
                            <div className="mt-2 text-xs font-medium uppercase tracking-wide opacity-70">{key}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )

}

function ComplexProps() {

    const [message, setMessage] = useState('')

    const users = [{
        user: {
            name: "Alice Johnson",
            email: "alice@example.com",
            avatar: "👩‍💼",
            role: "Admin",
            status: "Active",
            stats: {
                posts: 145,
                followers: 2834,
                following: 421,
            },
        },
        theme: {
            backgroundColor: "bg-gradient-to-br from-purple-100 to-blue-100",
            textColor: "text-gray-800",
            avatarBg: "bg-purple-300",
            badgeBg: "bg-purple-200",
        },
        actions: {
            primary: {
                label: "View Profile",
                onClick: () => setMessage("Viewing Alice's profile"),
                className: "bg-purple-500 text-white hover:bg-purple-600",
            },
            secondary: {
                label: "Message",
                onClick: () => setMessage("Opening chat with Alice"),
                className: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
            },
        },
    },
    {
        user: {
            name: "Marcus Chen",
            email: "marcus.c@studio.design",
            avatar: "🎨",
            role: "Designer",
            status: "Away",
            stats: {
                projects: 82,
                commits: 1105,
                reviews: 890,
            },
        },
        theme: {
            backgroundColor: "bg-gradient-to-tr from-orange-50 to-rose-100",
            textColor: "text-rose-900",
            avatarBg: "bg-orange-200",
            badgeBg: "bg-rose-200",
        },
        actions: {
            primary: {
                label: "View Portfolio",
                onClick: () => setMessage("Redirecting to external portfolio..."),
                className: "bg-rose-500 text-white hover:bg-rose-600 shadow-md",
            },
            secondary: {
                label: "Follow",
                onClick: () => setMessage("Following Marcus Chen"),
                className: "bg-transparent text-rose-600 border-2 border-rose-500 hover:bg-rose-50",
            },
        },
    }]

    return (
        <div className="space-y-8 px-4 py-10">
            <div className="mx-auto max-w-5xl">
                <h3 className="mb-6 text-center text-3xl font-bold text-white">User Profile Card</h3>
                <div className="grid gap-6 md:grid-cols-2">
                    {users.map((userData, index) => (
                        <UserProfileCard key={index} {...userData} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ComplexProps
