import React from "react";
import { Timeline } from "@/components/ui/timeline";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { TrendingUp, Minus, Trophy, Medal } from "lucide-react";
import { timelineData } from "@/data/dataTimeline";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Accreditations from "@/app/accreditations/page";
import { OrganizationSchema } from "@/components/Schema";

export const metadata = {
  title: "Accreditations & Rankings - SSIM | Top PGDM College in Hyderabad",
  description:
    "SSIM Hyderabad holds prestigious accreditations and top rankings, reflecting its excellence, quality standards, and leadership in management education.",
  keywords:
    "SSIM accreditations, SSIM rankings, business school ranking, AICTE approved, NBA accredited, SSIM recognition",
  openGraph: {
    title: "Accreditations & Rankings - SSIM | Top PGDM College in Hyderabad",
    description:
      "SSIM Hyderabad holds prestigious accreditations and top rankings, reflecting its excellence, quality standards, and leadership in management education.",
    url: "https://ssim.ac.in/about/accreditations-rankings",
    siteName: "Siva Sivani Institute of Management",
    images: [
      {
        url: "/logo-transparent-35-years.png",
        width: 400,
        height: 89,
        alt: "SSIM Accreditations and Rankings",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accreditations & Rankings - SSIM",
    description:
      "View the accreditations and rankings of Siva Sivani Institute of Management (SSIM).",
    images: ["/logo-transparent-35-years.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://ssim.ac.in/about/accreditations-rankings",
  },
};

export default function AccreditationsRankings() {
  const renderRankingGrid = (cards) => (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card, index) => (
          <RankingCard
            key={index}
            title={card.title}
            rankings={card.rankings}
          />
        ))}
      </div>
    </div>
  );

  const data = timelineData.map((item) => ({
    title: item.title,
    content: renderRankingGrid(item.cards),
  }));

  return (
    <>
      <OrganizationSchema description="SSIM Hyderabad holds prestigious accreditations and top rankings, reflecting its excellence, quality standards, and leadership in management education." />
      <div className="w-full">
        <div className="max-w-7xl mx-auto pt-16">
          <h2 className="px-5 sm:px-0 text-4xl font-bold md:text-5xl text-center text-black">
            Accreditations & Rankings
          </h2>
          {/* <p className="text-neutral-700 text-lg max-w-screen-md">
          I&apos;ve been working on Aceternity for the past 2 years. Here&apos;s
          a timeline of my journey.
        </p> */}
          <Tabs
            className="px-5 !pt-10 !pb-0 sm:py-20"
            defaultValue="accreditations"
          >
            <TabsList className="grid w-full grid-cols-2 text-navy bg-gradient-to-r from-purple-200 via-purple-50 to-purple-200">
              <TabsTrigger
                value="accreditations"
                className="data-[state=active]:bg-brandPurple data-[state=active]:text-white"
              >
                Accreditations
              </TabsTrigger>
              <TabsTrigger
                value="rankings"
                className="data-[state=active]:bg-brandPurple data-[state=active]:text-white"
              >
                Rankings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="rankings" className="space-y-8 sm:pt-16">
              <Timeline data={data} />
            </TabsContent>
            <TabsContent value="accreditations" className="space-y-8 sm:pt-16">
              <Accreditations />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}

const RankingCard = ({ title, description, rankings }) => {
  return (
    <Card className="w-full py-0 gap-0 max-w-full overflow-hidden border-none bg-card text-card-foreground shadow-lg transition-all duration-300 hover:shadow-xl">
      <CardHeader className="bg-brandPurple text-white py-4">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 min-w-5 text-white mr-2" />
          <CardTitle className="text-xl font-bold tracking-tight">
            {title}
          </CardTitle>
        </div>
        {description && (
          <CardDescription className="text-sm text-muted-foreground">
            {description}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="p-0">
        <div className="flex items-center justify-between bg-muted/50 px-6 py-3 text-sm font-medium text-muted-foreground">
          <span>Year</span>
          <span>Ranking</span>
        </div>
        <Separator />

        <div className="divide-y">
          {rankings.map((item, index) => {
            // Calculate trend compared to previous year
            const prevRank =
              index < rankings.length - 1
                ? rankings[index + 1].rank
                : item.rank;
            const trend =
              item.rank < prevRank
                ? "up"
                : item.rank >= prevRank
                ? "down"
                : "same";

            // Determine if this is a top 3 ranking
            const isNumericRank = typeof item.rank === "number";
            const isTopThree = isNumericRank && item.rank <= 3;

            return (
              <div
                key={index}
                className={`flex items-center justify-between px-6 py-4 transition-colors hover:bg-muted/30 ${
                  index === 0 ? "bg-primary/5" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  {index === 0 && (
                    <Badge
                      // variant="outline"
                      className="bg-primary/10 text-primary border-primary/20"
                    >
                      Latest
                    </Badge>
                  )}
                  <span className="font-medium">{item.year}</span>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={isTopThree ? "default" : "outline"}
                      className={`px-3 py-1 text-sm font-semibold ${
                        item.rank === 1
                          ? "bg-amber-500 hover:bg-amber-500/90 text-white"
                          : item.rank === 2
                          ? "bg-zinc-400 hover:bg-zinc-400/90 text-white"
                          : item.rank === 3
                          ? "bg-amber-700 hover:bg-amber-700/90 text-white"
                          : ""
                      }`}
                    >
                      {isTopThree && <Medal className="mr-1 h-3.5 w-3.5" />}
                      {isNumericRank ? `#${item.rank}` : item.rank}
                    </Badge>

                    {trend === "up" && (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    )}
                    {trend === "down" && (
                      <Minus className="h-4 w-4 text-muted-foreground" />
                    )}
                    {trend === "same" && index > 0 && (
                      <Minus className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  {item.text && (
                    <span className="text-xs text-muted-foreground text-right max-w-[200px]">
                      {item.text}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
