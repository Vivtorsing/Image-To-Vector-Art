const fs = require('fs/promises');
const { vectorize, ColorMode, Hierarchical, PathSimplifyMode } = require('@neplex/vectorizer');

//file location
const inputPath = "./image.png";
if(!inputPath) {
  console.error('Please provide an input image path as an argument.');
  process.exit(1);
}

async function convertToVector(inputPath, outputPath = 'output.svg') {
  try {
    //make image a buffer
    const imageBuffer = await fs.readFile(inputPath);
    
    //vector settings
    const svgContent = await vectorize(imageBuffer, {
      colorMode: ColorMode.Color,
      colorPrecision: 6,
      filterSpeckle: 4,
      spliceThreshold: 45,
      cornerThreshold: 60,
      hierarchical: Hierarchical.Stacked,
      mode: PathSimplifyMode.Spline,
      layerDifference: 5,
      lengthThreshold: 5,
      maxIterations: 2,
      pathPrecision: 5
    });
    
    //save svg file
    await fs.writeFile(outputPath, svgContent);
    console.log(`Vector SVG saved to ${outputPath}`);
  } catch (error) {
    console.error('Error during conversion:', error);
  }
}

convertToVector(inputPath);