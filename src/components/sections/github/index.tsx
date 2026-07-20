"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { GitHubStats } from "@/components/bits/GitHubStats";
type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function GitHubStatsParent({ rayOrigin, className }: { rayOrigin?: Origin, className?: string }) {
    return (
        <SectionShell className={className} rayOrigin={rayOrigin}>
            <Container>
                <GitHubStats />
            </Container>
        </SectionShell>
    );
};