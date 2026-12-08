import * as React from "react";
import type { NextPage } from "next";
import BasicPageMeta from "@/components/meta/BasicPageMeta";
import NavBar from "@/components/NavBar";
import Footer from "@/components/homepage/footer";
import SearchTopLines from "@/components/search/SearchTopLines";
import AccordionCard from "@/components/AccordionCard";
import {
  DiscoveryMobileTitle,
  DiscoveryTitle,
} from "@/components/DiscoveryTitle";
import { inclusionCriteria } from "@/components/about/inclusionCriteria";

const PAGE_TITLE = "About Data Discovery";
const ELIAS_2019_URL = "https://pubmed.ncbi.nlm.nih.gov/31049390/";
const SDOH_DOMAINS_URL =
  "https://odphp.health.gov/healthypeople/priority-areas/social-determinants-health";

const AboutPage: NextPage = () => {
  return (
    <>
      <BasicPageMeta
        title={PAGE_TITLE}
        description="Learn about the SDOH & Place Data Discovery App and how datasets are selected for indexing."
      />
      <NavBar />
      <SearchTopLines />
      <main className="min-[940px]:pt-32">
        <div className="w-full bg-lightviolet px-4 py-8 min-[940px]:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="min-[940px]:hidden">
              <DiscoveryMobileTitle title={PAGE_TITLE} as="h1" />
            </div>
            <div className="hidden min-[940px]:block">
              <DiscoveryTitle title={PAGE_TITLE} as="h1" />
            </div>
          </div>
        </div>
        <div className="px-4 pb-24 pt-12 min-[940px]:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-6 text-l leading-8 text-almostblack">
              <p>
                We aim to prioritize the integration of transparent, publicly
                accessible, and high quality datasets for indexing in the Data
                Discovery Search Tool. Our goal is to make quality measures
                needed for research, advocacy, and planning for healthy
                environments and communities as accessible as possible. Rather
                than load our system with thousands of options, we instead are
                building a curated list of top-recommended datasets for use. To
                ensure quality, we incorporate multiple factors to decide
                whether a dataset should be indexed in the Data Discovery App.
              </p>
              <p>
                The purpose of the Data Discovery Search Tool is to make finding
                quality social and structural determinants of health data easier
                for stakeholders, scholars, and community members, in the format
                they need, with details needed for using the data in practice.
                Thus, all datasets being indexed must include measures
                representing social/structural determinants of health data,
                across any of the following categories: demographics, economic
                stability, employment, education, food environment, health &amp;
                healthcare, housing, natural environment, neighborhood &amp;
                built environment, physical activity &amp; lifestyle, safety,
                social &amp; community context, and transportation &amp;
                infrastructure.
              </p>
              <p>
                We currently define these categories as an adaptation of SDOH
                topics as outlined in{" "}
                <a
                  href={ELIAS_2019_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Elias et al. (2019)
                </a>
                , building on the 5 SDOH groupings presented by the{" "}
                <a
                  href={SDOH_DOMAINS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  U.S. Centers for Disease Control and Prevention
                </a>{" "}
                (CDC).
              </p>
              <p>
                We focus on measures that exist and can be measured at
                neighborhood, regional, and geographic scales. Data may be
                presented at address-level, at multiple scales (i.e. census
                tract or zip code), and across multiple data formats (i.e. CSV
                versus shapefile). In our initial version, we focus on
                nation-wide measures, meaning the data should be available
                across the United States. Future versions may include
                region-specific measures, as shared by the user community.
              </p>
            </div>
            <div className="mt-12 flex flex-col gap-3">
              {inclusionCriteria.map(({ title, paragraphs }, index) => (
                <AccordionCard
                  key={title}
                  title={title}
                  defaultOpen={index === 0}
                >
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </AccordionCard>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
