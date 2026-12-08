export type InclusionCriterion = {
  title: string;
  paragraphs: string[];
};

export const inclusionCriteria: InclusionCriterion[] = [
  {
    title: "Relevant",
    paragraphs: [
      "Data added to the Data Discovery App should have a clear relationship to social determinants of health, or, the non-medical factors that influence health outcomes (CDC). Medical data or health outcomes data on its own is outside the scope of inclusion for the Data Discovery App, though datasets that include it at a de-identified level, available for public use, alongside other SDOH measures may be incorporated.",
    ],
  },
  {
    title: "Community-level / Spatial",
    paragraphs: [
      "The Data Discovery App prioritizes the addition of national-level datasets, however, the spatial resolution of the data added can vary, including, but not limited to: address-level, census tract, census block group, zip code or zip code tabulation areas, city, county, and state. Some data at county- or state-levels may seem coarse, but may include measures that are still important in driving local health impacts, like policy variations. The definition of “national-level” may vary across datasets, with some including the contiguous 48 states, others including Alaska and Hawaii, and others including U.S. territories and Native American Reservations.",
    ],
  },
  {
    title: "Temporal",
    paragraphs: [
      "The Data Discovery App prefers to include data that are current (less than 10 years). Whenever possible, the inclusion of data that spans multiple years is highly encouraged, to support longitudinal analyses and policy evaluation. Historical datasets may also be included when they capture important policy changes, historical conditions, or unique information that cannot be obtained elsewhere.",
    ],
  },
  {
    title: "Analytical",
    paragraphs: [
      "The Data Discovery App prioritizes the inclusion of downloadable datasets that allow users to view and analyze data in a multitude of ways. Image-based data may also be included (historical map imagery, google street view, etc.).",
      "Tabular represents data that is stored in Google Sheets, Numbers, or Microsoft Excel, and is often stored in .csv format. Spatial data includes geographic coordinates, or other methods to represent where data is located. Non-spatial data represents data that is not defined by a specific location.",
    ],
  },
  {
    title: "Data Quality",
    paragraphs: [
      "Data quality is evaluated by considering completeness, reporting consistency, geographic coverage, missing values, and other factors that may influence interpretation. Data limitations do not automatically prevent inclusion, but they should be well understood and appropriately documented before integration into the Data Discovery Search Tool.",
    ],
  },
  {
    title: "Findable",
    paragraphs: [
      "Data should be accompanied by sufficient identifying information, including clear titles, source organizations, release dates, version information, and supporting documentation. This information supports reliable dataset identification, future maintenance, and long-term management within the Data Discovery ecosystem.",
    ],
  },
  {
    title: "Accessible",
    paragraphs: [
      "The Data Discovery App considers whether data can be obtained through stable and appropriate access mechanisms that support long-term maintenance. Publicly available resources are generally preferred, although restricted-access datasets may also be included when they provide important information unavailable from other sources.",
    ],
  },
  {
    title: "Interoperable",
    paragraphs: [
      "Data should be compatible with the technical standards used throughout the Data Discovery App. File formats, geographic identifiers, coding schemes, and data structures should support efficient integration with existing datasets while minimizing extensive preprocessing or harmonization.",
    ],
  },
  {
    title: "Reusable",
    paragraphs: [
      "Data should include sufficient documentation to support interpretation, future maintenance, and responsible reuse. Information describing variables, processing methods, temporal and spatial coverage, limitations, and licensing improves long-term usability and reproducibility.",
    ],
  },
  {
    title: "Documentation",
    paragraphs: [
      "Data should be accompanied by standardized metadata describing their source, variables, processing methods, geographic and temporal coverage, limitations, and other information necessary to support long-term management and reuse. Detailed documentation requirements, typically, are provided in the More Links section of a selected dataset.",
    ],
  },
];
