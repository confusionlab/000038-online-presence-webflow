/**
 * This script extracts component props from devlink .d.ts and .js files
 * and generates a JSON file that can be imported at runtime.
 * 
 * Run with: node scripts/extract-props.js
 */

const fs = require('fs');
const path = require('path');

const devlinkDir = path.join(__dirname, '..', 'devlink');
const outputFile = path.join(__dirname, '..', 'lib', 'component-props.json');

// Components to skip (internal/utility)
const skipComponents = ['DevLinkProvider', '_Builtin', 'devlink', 'devlinkContext', 'interactions', 'utils', 'types', 'index'];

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

// Main extraction
function extractAllProps() {
  const componentProps = {};
  
  const files = fs.readdirSync(devlinkDir);
  const dtsFiles = files.filter(f => f.endsWith('.d.ts') && !skipComponents.some(s => f.startsWith(s)));
  
  for (const dtsFile of dtsFiles) {
    const componentName = dtsFile.replace('.d.ts', '');
    const dtsPath = path.join(devlinkDir, dtsFile);
    const jsPath = path.join(devlinkDir, `${componentName}.js`);
    
    try {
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

// Run extraction and save
const props = extractAllProps();

// Ensure lib directory exists
const libDir = path.dirname(outputFile);
if (!fs.existsSync(libDir)) {
  fs.mkdirSync(libDir, { recursive: true });
}

fs.writeFileSync(outputFile, JSON.stringify(props, null, 2));

console.log(`✓ Extracted props for ${Object.keys(props).length} components`);
console.log(`✓ Saved to ${outputFile}`);
console.log('\nComponents with props:');
Object.entries(props).forEach(([name, propsList]) => {
  console.log(`  ${name}: ${propsList.map(p => p.name).join(', ')}`);
});

