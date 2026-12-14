
import {
    Users,
    UserRoundX,
    UserRoundCheck,
} from "lucide-react";

import type { TeamsStats as TeamsStatsType } from "../_types";

type TeamsStatsProps = {
    stats: TeamsStatsType;
};

export default function TeamsStats({ stats }: TeamsStatsProps) {
    const statsCards = [
        {
            title: "Total Teams",
            value: stats.all,
            description: "All teams",
            icon: Users,
            iconColor: "text-[#2563EB]",
            iconBg: "bg-[#2563EB]/10",
            accent: "border-l-[#2563EB]",
        },
        {
            title: "Active Teams",
            value: stats.active,
            description: "Currently active teams",
            icon: UserRoundCheck,
            iconColor: "text-[#16A34A]",
            iconBg: "bg-[#16A34A]/10",
            accent: "border-l-[#16A34A]",
        },
        {
            title: "Inactive Teams",
            value: stats.inactive,
            description: "Currently inactive teams",
            icon: UserRoundX,
            iconColor: "text-destructive",
            iconBg: "bg-destructive/10",
            accent: "border-l-destructive",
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
