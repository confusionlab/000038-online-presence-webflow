import {
  ApothecaryTag,
  ExperimentTable,
  ExperimentsListText,
  FooterExpanded,
  FooterSimple,
  Grid,
  HeadingLined,
  HingedHeadingSection,
  Image,
  LinedHeadingSection,
  Navbar,
  NavbarLink,
  NavbarWToggle,
  ProjectCard,
  SectionMainTitle,
  SimpleLinedHeading,
  SimpleSquareCornerLinedHeading,
  Square,
  SquareCornerLine,
  Stair,
  TableContent,
  Text,
} from "../devlink";

// Component registry - maps component names to their implementations
export const componentRegistry: Record<string, React.ComponentType<any>> = {
  ApothecaryTag,
  ExperimentTable,
  ExperimentsListText,
  FooterExpanded,
  FooterSimple,
  Grid,
  HeadingLined,
  HingedHeadingSection,
  Image,
  LinedHeadingSection,
  Navbar,
  NavbarLink,
  NavbarWToggle,
  ProjectCard,
  SectionMainTitle,
  SimpleLinedHeading,
  SimpleSquareCornerLinedHeading,
  Square,
  SquareCornerLine,
  Stair,
  TableContent,
  Text,
};

// Component prop definitions for documentation
export const componentProps: Record<string, { name: string; type: string; default?: string }[]> = {
  ApothecaryTag: [
    { name: "text1", type: "string", default: "Type" },
    { name: "text2", type: "string", default: "Ver. 01" },
    { name: "text3", type: "string", default: "ConFusion Lab" },
  ],
  HeadingLined: [
    { name: "text", type: "string", default: "Heading" },
  ],
  ProjectCard: [
    { name: "variant", type: "string", default: "Base" },
    { name: "image", type: "string", default: "(webflow cdn url)" },
    { name: "type", type: "string", default: "Interactive Media" },
    { name: "year", type: "string", default: "2025" },
    { name: "title", type: "string", default: "Project Title Wonderfull" },
  ],
  TableContent: [
    { name: "variant", type: "string", default: "Base" },
    { name: "label", type: "string", default: "Name" },
    { name: "content", type: "string", default: "ConFusion Lab" },
    { name: "image", type: "string" },
    { name: "hide", type: "boolean" },
  ],
};

// Get list of all available components
export const getComponentNames = () => Object.keys(componentRegistry);

// Get component by name (case-insensitive)
export const getComponent = (name: string) => {
  const normalizedName = Object.keys(componentRegistry).find(
    (key) => key.toLowerCase() === name.toLowerCase()
  );
  return normalizedName ? componentRegistry[normalizedName] : null;
};

// Parse query params into props, handling type conversions
export const parseQueryProps = (searchParams: Record<string, string | string[] | undefined>) => {
  const props: Record<string, any> = {};
  
  for (const [key, value] of Object.entries(searchParams)) {
    if (value === undefined) continue;
    
    const strValue = Array.isArray(value) ? value[0] : value;
    
    // Try to parse as JSON for complex types
    if (strValue.startsWith("{") || strValue.startsWith("[")) {
      try {
        props[key] = JSON.parse(strValue);
        continue;
      } catch {
        // Not valid JSON, use as string
      }
    }
    
    // Parse booleans
    if (strValue === "true") {
      props[key] = true;
      continue;
    }
    if (strValue === "false") {
      props[key] = false;
      continue;
    }
    
    // Parse numbers
    const num = Number(strValue);
    if (!isNaN(num) && strValue !== "") {
      props[key] = num;
      continue;
    }
    
    // Default to string
    props[key] = strValue;
  }
  
  return props;
};

