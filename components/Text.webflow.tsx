import { declareComponent } from '@webflow/react';
import { props } from '@webflow/data-types';
import { Text } from './Text';
// import '../styles/global.css'; // Import global styles

// Declare the component
export default declareComponent(Text, {

  // Component metadata
  name: "Text",
  description: "A simple text component",
  group: "Content",

  // Prop definitions
  props: {
    text: props.Text({ 
        name: "Text Content",
        defaultValue: "Text"
    }),
  },
  // Optional configuration
  options: {
    applyTagSelectors: true,
  },
});
