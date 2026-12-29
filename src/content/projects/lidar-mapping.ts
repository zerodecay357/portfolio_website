import type { Project } from "@/lib/types";

const project: Project = {
  slug: "lidar-mapping",
  tier: 2,
  title: "Mapping with a laser",
  oneLiner: "A robot navigation stack that turns laser scans and motion readings into a map, then plans a path through it.",
  field: "Robot navigation",
  year: "2026",
  credit: "Built on the open-source FAST-LIO2, OctoMap and Nav2. My work is the integration, calibration and launch setup.",
  threeD: "lidar-map",
  stats: [
    { value: 10, label: "laser scans per second" },
    { value: 250, label: "motion readings per second" },
    { value: 5, suffix: " cm", label: "map resolution" },
  ],
  chapters: [
    {
      heading: "From points to a floor plan",
      paragraphs: [
        "The sensor is a Unitree L2, which returns about 5,000 points in each scan and has a motion sensor inside. FAST-LIO2 combines the two to work out where the robot is and to build a 3D map. OctoMap flattens that into a floor plan with 5 cm cells, and Nav2 plans a path to a goal.",
        "One scan takes a tenth of a second and the robot moves during it, so the points have to be corrected for motion first. The laser and motion clocks inside the sensor also disagree. An offset of 85 ms lines them up.",
      ],
    },
    {
      heading: "One wrong rotation",
      paragraphs: [
        "Each of these programs has its own idea of which way is forward and where the origin is. My first navigation setup contained a 90 degree rotation, added while debugging, that tipped the map on its side. The launch file went through four versions before all the frames agreed.",
      ],
    },
  ],
  links: [],
};

export default project;
