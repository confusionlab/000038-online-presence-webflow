// AUTO-GENERATED FILE - DO NOT EDIT
// Run "pnpm extract-props" to regenerate

import {
  ApothecaryTag,
  DualLineApothercary,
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

import generatedProps from "./component-props.json";

// Component registry - auto-generated from devlink folder
export const componentRegistry: Record<string, React.ComponentType<any>> = {
  ApothecaryTag,
  DualLineApothercary,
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

// Prop definition type
export interface PropDefinition {
  name: string;
  type: string;
  default?: string;
  options?: string[]; // For select/variant types
}

// Component props - auto-generated from devlink
export const componentProps: Record<string, PropDefinition[]> = generatedProps as Record<string, PropDefinition[]>;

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
