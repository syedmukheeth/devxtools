import fs from 'fs';
import path from 'path';

const toolsData = JSON.parse(fs.readFileSync('./src/data/dev-tools.json', 'utf-8'));
const existingTools = ['json-formatter', 'jwt-decoder', 'token-counter', 'pdf-to-markdown', 'cron-generator'];

const template = (tool) => `---
import ToolLayout from '../../layouts/ToolLayout.astro';
import ToolInput from '../../components/ToolInput.astro';
import CopyButton from '../../components/CopyButton.astro';

const faqs = [
  { q: "What is ${tool.name}?", a: "${tool.description} It runs entirely in your browser without sending any data to a server." },
  { q: "Is this tool safe and private?", a: "Yes, absolutely. Because the processing happens 100% locally in your browser (client-side), your data never leaves your computer." },
  { q: "Does it work offline?", a: "Yes. Once you load this page, the underlying scripts are cached. You can disconnect from the internet and still use the tool." },
  { q: "Is there an API available?", a: "Not currently. DevXTools is designed as a client-side interface for developers to run utilities quickly." },
  { q: "How much does it cost?", a: "It is completely free to use without any sign-ups or limits." }
];

const relatedTools = [
  // These will be hardcoded placeholders for now
  { name: "JSON Formatter", slug: "json-formatter", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>' },
  { name: "JWT Decoder", slug: "jwt-decoder", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>' },
  { name: "Token Counter", slug: "token-counter", icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="8" y1="12" x2="16" y2="12"></line></svg>' }
];

const howToSteps = [
  "Enter or paste your data into the input field above.",
  "Configure any necessary options or click the primary action button.",
  "Copy the generated result to your clipboard using the copy button."
];
---

<ToolLayout
  title="${tool.name}"
  description="${tool.description} Free, fast, and secure client-side developer utility."
  toolSlug="${tool.slug}"
  keywords="${tool.slug.replace(/-/g, ' ')}, developer tools, online utility"
  faqs={faqs}
  relatedTools={relatedTools}
  howToSteps={howToSteps}
>
  <div class="flex flex-col md:flex-row gap-6">
    <!-- Input Panel -->
    <div class="flex-1 flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <label for="input-area" class="text-sm font-bold text-primary tracking-wider uppercase">Input</label>
        <button id="btn-example" class="text-xs text-secondary hover:text-primary transition-colors">Try an example</button>
      </div>
      <textarea 
        id="input-area" 
        class="w-full h-64 bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg p-4 font-mono text-textprimary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y"
        placeholder="Enter data here..."
      ></textarea>
      
      <!-- Action Bar -->
      <div class="flex flex-wrap items-center gap-3">
        <button id="btn-action" class="tool-btn bg-primary text-background font-bold px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          Process Data
          <span class="hidden sm:inline ml-2 opacity-60 text-[10px]">⌘Enter</span>
        </button>
        <button id="btn-clear" class="tool-btn bg-surface border border-border text-textprimary px-6 py-2 rounded-lg hover:border-red-500/50 hover:text-red-400 transition-colors">
          Clear
        </button>
      </div>
    </div>

    <!-- Output Panel -->
    <div class="flex-1 flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <label for="output-area" class="text-sm font-bold text-primary tracking-wider uppercase">Output</label>
      </div>
      <div class="relative flex-1 group">
        <textarea 
          id="output-area" 
          class="w-full h-full min-h-[16rem] bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg p-4 font-mono text-textprimary focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-y"
          placeholder="Result will appear here..."
          readonly
        ></textarea>
        <!-- Sticky Copy Button -->
        <div class="absolute bottom-4 right-4 z-20">
          <CopyButton targetId="output-area" />
        </div>
      </div>
    </div>
  </div>
</ToolLayout>

<script>
  function initTool() {
    const inputEl = document.getElementById('input-area');
    const outputEl = document.getElementById('output-area');
    const btnAction = document.getElementById('btn-action');
    const btnClear = document.getElementById('btn-clear');
    const btnExample = document.getElementById('btn-example');

    if (!inputEl || !outputEl || !btnAction) return;

    // Local Storage Key
    const STORAGE_KEY = 'devx_${tool.slug.replace(/-/g, '_')}';

    // Load saved data
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      inputEl.value = saved;
      processData();
    }

    function processData() {
      const val = inputEl.value;
      localStorage.setItem(STORAGE_KEY, val);
      
      if (!val.trim()) {
        outputEl.value = '';
        return;
      }

      // TODO: Implement actual logic
      try {
        outputEl.value = "Processed: " + val;
      } catch (err) {
        outputEl.value = "Error processing data.";
      }
    }

    btnAction.addEventListener('click', processData);
    
    inputEl.addEventListener('input', () => {
      // Optional: live updating can go here
    });

    btnExample?.addEventListener('click', () => {
      inputEl.value = "Sample data for ${tool.name}";
      processData();
    });

    btnClear?.addEventListener('click', () => {
      inputEl.value = '';
      outputEl.value = '';
      localStorage.removeItem(STORAGE_KEY);
      inputEl.focus();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        processData();
      }
    });
  }

  // Ensure scripts run after DOM loaded and on view transitions
  document.addEventListener('DOMContentLoaded', initTool);
  document.addEventListener('astro:page-load', initTool);
</script>
`;

toolsData.forEach(tool => {
  if (!existingTools.includes(tool.slug)) {
    const filePath = path.join('./src/pages/tools', tool.slug + '.astro');
    fs.writeFileSync(filePath, template(tool));
    console.log("Generated " + tool.slug + ".astro");
  }
});
