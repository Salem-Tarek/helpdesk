
import {
    Ticket,
    CircleDot,
    Clock3,
    CheckCircle2,
} from "lucide-react";

import type { TicketsStats as TicketsStatsType } from "../_types";

type TicketsStatsProps = {
    stats: TicketsStatsType;
};

export default function TicketsStats({ stats }: TicketsStatsProps) {
    const statsCards = [
        {
            title: "Total Tickets",
            value: stats.total,
            description: "All tickets",
            icon: Ticket,
            iconColor: "text-[#2563EB]",
            iconBg: "bg-[#2563EB]/10",
            accent: "border-l-[#2563EB]",
        },
        {
            title: "Open Tickets",
            value: stats.open,
            description: "Awaiting response",
            icon: CircleDot,
            iconColor: "text-[#2563EB]",
            iconBg: "bg-[#2563EB]/10",
            accent: "border-l-[#2563EB]",
        },
        {
            title: "In Progress",
            value: stats.in_progress,
            description: "Currently being handled",
            icon: Clock3,
            iconColor: "text-[#D97706]",
            iconBg: "bg-[#D97706]/10",
            accent: "border-l-[#D97706]",
        },
        {
            title: "Closed Tickets",
            value: stats.closed,
            description: "Successfully resolved",
            icon: CheckCircle2,
            iconColor: "text-[#16A34A]",
            iconBg: "bg-[#16A34A]/10",
            accent: "border-l-[#16A34A]",
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statsCards.map((stat) => {
                const Icon = stat.icon;

                return (
                    <div
                        key={stat.title}
                        className={`group rounded-xl border border-l-4 ${stat.accent} bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md`}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-[#64748B]">
                                    {stat.title}
                                </p>

                                <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A]">
                                    {stat.value}
                                </h3>
                            </div>

                            <div
                                className={`flex size-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                            >
                                <Icon
                                    size={22}
                                    className={stat.iconColor}
                                    strokeWidth={2}
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 border-t pt-3">
                            <p className="text-xs text-[#64748B]">
                                {stat.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
