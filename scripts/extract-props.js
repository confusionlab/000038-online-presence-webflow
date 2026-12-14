/**
 * This script extracts component props from devlink .d.ts and .js files
 * and generates both:
 * 1. A JSON file with prop definitions
 * 2. A TypeScript file with the component registry
 * 
 * Run with: node scripts/extract-props.js
 */

const fs = require('fs');
const path = require('path');

const devlinkDir = path.join(__dirname, '..', 'devlink');
const libDir = path.join(__dirname, '..', 'lib');
const propsOutputFile = path.join(libDir, 'component-props.json');
const registryOutputFile = path.join(libDir, 'generated-components.ts');

// Components/files to skip (internal/utility)
const SKIP_FILES = [
  'DevLinkProvider',
  '_Builtin',
  'devlink',
  'devlinkContext',
  'interactions',
  'utils',
  'types',
  'index'
];

// Map TypeScript types to simpler types for the UI
function mapType(tsType) {
  if (!tsType) return 'string';
  
  // Union types (variants)
  if (tsType.includes('|') && tsType.includes('"')) {
    const options = tsType.match(/"([^"]+)"/g);
    if (options) {
      return {
        type: 'select',
        options: options.map(o => o.replace(/"/g, ''))
      };
    }
  }
  
  if (tsType.includes('React.ReactNode')) return 'string';
  if (tsType.includes('Types.Asset.Image')) return 'image';
  if (tsType.includes('Types.Basic.Link')) return 'link';
  if (tsType.includes('boolean')) return 'boolean';
  if (tsType.includes('number')) return 'number';
  if (tsType.includes('React.ElementType')) return null; // Skip 'as' prop
  
  return 'string';
}

// Extract props from .d.ts file
function extractPropsFromDts(dtsContent) {
  const props = [];
  
  // Match the props object in declare function Component(props: { ... })
  const propsMatch = dtsContent.match(/props:\s*\{([^}]+)\}/s);
  if (!propsMatch) return props;
  
  const propsBlock = propsMatch[1];
  
  // Match each prop line: propName?: Type;
  const propRegex = /(\w+)\??\s*:\s*([^;]+);/g;
  let match;
  
  while ((match = propRegex.exec(propsBlock)) !== null) {
    const [, name, type] = match;
    const mappedType = mapType(type.trim());
    
    // Skip internal props like 'as'
    if (name === 'as' || mappedType === null) continue;
    
    if (typeof mappedType === 'object') {
      props.push({ name, ...mappedType });
    } else {
      props.push({ name, type: mappedType });
    }
  }
  
  return props;
}

// Extract default values from .js file
function extractDefaultsFromJs(jsContent) {
  const defaults = {};
  
  // Match the destructuring pattern: { propName = "default", ... }
  const funcMatch = jsContent.match(/export function \w+\(\{([^}]+)\}/s);
  if (!funcMatch) return defaults;
  
  const paramsBlock = funcMatch[1];
  
  // Match: propName = "value" or propName = value
  const defaultRegex = /(\w+)\s*=\s*(?:"([^"]*)"|([\w.]+))/g;
  let match;
  
  while ((match = defaultRegex.exec(paramsBlock)) !== null) {
    const [, name, stringVal, otherVal] = match;
    if (name === 'as' || name === '_Component') continue;
    
    defaults[name] = stringVal !== undefined ? stringVal : otherVal;
  }
  
  return defaults;
}

// Get all component names from devlink folder
function getComponentNames() {
  const files = fs.readdirSync(devlinkDir);
  const componentNames = [];
  
  for (const file of files) {
    // Only look at .js files (not .d.ts or .module.css)
    if (!file.endsWith('.js')) continue;
    
    const name = file.replace('.js', '');
    
    // Skip internal files
    if (SKIP_FILES.includes(name)) continue;
    
    // Check if it exports a function with the same name (is a component)
    const jsPath = path.join(devlinkDir, file);
    const jsContent = fs.readFileSync(jsPath, 'utf-8');
    
    // Check for "export function ComponentName" pattern
    if (jsContent.includes(`export function ${name}`)) {
      componentNames.push(name);
    }
  }
  
  return componentNames.sort();
}

// Main extraction
function extractAllProps(componentNames) {
  const componentProps = {};
  
  for (const componentName of componentNames) {
    const dtsPath = path.join(devlinkDir, `${componentName}.d.ts`);
    const jsPath = path.join(devlinkDir, `${componentName}.js`);
    
    try {
      if (!fs.existsSync(dtsPath)) continue;
      
      const dtsContent = fs.readFileSync(dtsPath, 'utf-8');
      const props = extractPropsFromDts(dtsContent);
      
      // Get defaults from JS file if it exists
      if (fs.existsSync(jsPath)) {
        const jsContent = fs.readFileSync(jsPath, 'utf-8');
        const defaults = extractDefaultsFromJs(jsContent);
        
        // Merge defaults into props
        for (const prop of props) {
          if (defaults[prop.name] !== undefined) {
            prop.default = defaults[prop.name];
          }
        }
      }
      
      if (props.length > 0) {
        componentProps[componentName] = props;
      }
    } catch (err) {
      console.error(`Error processing ${componentName}:`, err.message);
    }
  }
  
  return componentProps;
}

// Generate the component registry TypeScript file
function generateComponentRegistry(componentNames) {
  const imports = componentNames.map(name => `  ${name},`).join('\n');
  const registry = componentNames.map(name => `  ${name},`).join('\n');
  
  return `// AUTO-GENERATED FILE - DO NOT EDIT
// Run "pnpm extract-props" to regenerate

import {
${imports}
} from "../devlink";

import generatedProps from "./component-props.json";

// Component registry - auto-generated from devlink folder
export const componentRegistry: Record<string, React.ComponentType<any>> = {
${registry}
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
`;
}

// Ensure lib directory exists
if (!fs.existsSync(libDir)) {
  fs.mkdirSync(libDir, { recursive: true });
}

// Get all components
const componentNames = getComponentNames();
console.log(`Found ${componentNames.length} components in devlink/`);

// Extract props
const props = extractAllProps(componentNames);

// Save props JSON
fs.writeFileSync(propsOutputFile, JSON.stringify(props, null, 2));
console.log(`✓ Saved props to ${propsOutputFile}`);

// Generate and save component registry
const registryContent = generateComponentRegistry(componentNames);
fs.writeFileSync(registryOutputFile, registryContent);
console.log(`✓ Generated component registry at ${registryOutputFile}`);

console.log(`\nComponents (${componentNames.length}):`);
componentNames.forEach(name => {
  const propCount = props[name]?.length || 0;
  console.log(`  ${name}${propCount > 0 ? ` (${propCount} props)` : ''}`);
});
