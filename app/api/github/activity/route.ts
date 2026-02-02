import { NextResponse } from "next/server";
import { getLatestCommits } from "@/lib/github";

export async function GET() {
    try {
        const commits = await getLatestCommits(5);

        return NextResponse.json({
            commits,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error("GitHub activity API error:", error);
        return NextResponse.json(
            { error: "Failed to fetch GitHub activity" },
            { status: 500 }
        );
    }
}
