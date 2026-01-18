
import fs from 'fs';
import path from 'path';

const REGISTRY_DIR = path.join(process.cwd(), 'registry');
const PACKAGES_DIR = path.join(process.cwd(), 'packages/systems');
const OUTPUT_DIR = path.join(process.cwd(), 'public/registry');
const R_DIR = path.join(process.cwd(), 'public/r');

// Ensure output directories exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
if (!fs.existsSync(R_DIR)) {
  fs.mkdirSync(R_DIR, { recursive: true });
}

async function buildRegistry() {
  console.log('🏗️  Building GenUI Registry...');

  const registryFiles = fs.readdirSync(REGISTRY_DIR).filter(file => file.endsWith('.json'));
  const index: any[] = [];

  for (const file of registryFiles) {
    const content = fs.readFileSync(path.join(REGISTRY_DIR, file), 'utf-8');
    try {
      const item = JSON.parse(content);
      console.log(`Processing ${item.name}...`);

      // Validate files exist
      for (const fileDef of item.files) {
        const sourcePath = path.join(process.cwd(), fileDef.path);
        if (!fs.existsSync(sourcePath)) {
          console.error(`❌ Error in ${item.name}: File not found at ${sourcePath}`);
          process.exit(1);
        }
      }

      // Map files and inject content
      const enrichedFiles = item.files.map((fileDef: any) => {
        const sourcePath = path.join(process.cwd(), fileDef.path);
        const content = fs.readFileSync(sourcePath, 'utf-8');
        return {
          ...fileDef,
          content
        };
      });

      const enrichedItem = {
        ...item,
        files: enrichedFiles
      };

      const shortName = item.name.replace('generic-', '');

      // Add to index
      const indexEntry = {
        name: item.name,
        dependencies: item.dependencies,
        registryDependencies: item.registryDependencies,
        type: item.type,
      };
      
      index.push(indexEntry);
      
      if (shortName !== item.name) {
        index.push({
          ...indexEntry,
          name: shortName
        });
      }

      // Write enriched JSON to public/registry and public/r
      const writePublic = (name: string, data: any) => {
        const namedData = { ...data, name };
        fs.writeFileSync(path.join(OUTPUT_DIR, `${name}.json`), JSON.stringify(namedData, null, 2));
        fs.writeFileSync(path.join(R_DIR, `${name}.json`), JSON.stringify(namedData, null, 2));
      };

      writePublic(item.name, enrichedItem);
      
      if (shortName !== item.name) {
        writePublic(shortName, enrichedItem);
      }

    } catch (error) {
      console.error(`❌ Error parsing ${file}:`, error);
    }
  }

  // Write index.json
  const indexContent = JSON.stringify(index, null, 2);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'index.json'), indexContent);
  fs.writeFileSync(path.join(R_DIR, 'index.json'), indexContent);

  console.log(`✅ Registry built successfully! (${registryFiles.length} items with code content)`);
}

buildRegistry().catch(console.error);
