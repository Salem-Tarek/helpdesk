import type { Ticket } from "@/app/(dashboard)/tickets/_types/ticket";

export const tickets: Ticket[] = [
    {
        id: "1",
        subject: "Unable to login to my account",
        description: "I cannot access my account after resetting my password.",
        status: "open",
        priority: "high",
        customer: {
            id: "101",
            name: "Ahmed Hassan",
            email: "ahmed@example.com",
        },
        created_at: "2026-11-20T10:30:00Z",
    },
    {
        id: "2",
        subject: "Payment issue",
        description: "My payment was completed but the order is still pending.",
        status: "in_progress",
        priority: "medium",
        customer: {
            id: "102",
            name: "Sara Mohamed",
            email: "sara@example.com",
        },
        created_at: "2026-11-19T12:00:00Z",
    },
    {
        id: "3",
        subject: "Cannot update profile",
        description: "I get an error when updating my profile information.",
        status: "closed",
        priority: "low",
        customer: {
            id: "103",
            name: "Omar Ali",
            email: "omar@example.com",
        },
        created_at: "2026-11-18T09:00:00Z",
    },
    {
        id: "4",
        subject: "Dashboard not loading",
        description: "The dashboard keeps showing a blank screen.",
        status: "open",
        priority: "high",
        customer: {
            id: "104",
            name: "Mona Adel",
            email: "mona@example.com",
        },
        created_at: "2026-11-17T14:00:00Z",
    },
    {
        id: "5",
        subject: "Request for account upgrade",
        description: "I want to upgrade my current subscription.",
        status: "in_progress",
        priority: "low",
        customer: {
            id: "105",
            name: "Khaled Samir",
            email: "khaled@example.com",
        },
        created_at: "2026-11-16T11:00:00Z",
    },
];