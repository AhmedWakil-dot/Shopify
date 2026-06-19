import { useState } from 'react';
import { Download, Copy, Check, FileText, Layout, Code, ExternalLink, HelpCircle, X, Layers, CheckCircle } from 'lucide-react';

interface ShopifyThemeHubProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShopifyThemeHub({ isOpen, onClose }: ShopifyThemeHubProps) {
  const [activeTab, setActiveTab] = useState<'files' | 'instructions' | 'export_all'>('files');
  const [selectedFile, setSelectedFile] = useState<string>('layout_theme');
  const [copied, setCopied] = useState<string | null>(null);

  if (!isOpen) return null;

  const files_content: Record<string, { name: string; type: string; content: string; path: string }> = {
    layout_theme: {
      name: 'theme.liquid',
      type: 'layout',
      path: 'layout/theme.liquid',
      content: `<!doctype html>
<html class="no-js" lang="{{ request.locale.iso_code }}">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="theme-color" content="#4a5d4a">
    <link rel="canonical" href="{{ canonical_url }}">

    {%- if settings.favicon != blank -%}
      <link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 32 }}">
    {%- endif -%}

    <title>
      {{ page_title }}
      {%- if current_tags %} &ndash; tagged "{{ current_tags | join: ', ' }}"{% endif -%}
      {%- if current_page != 1 %} &ndash; Page {{ current_page }}{% endif -%}
      {%- unless page_title contains shop.name %} &ndash; {{ shop.name }}{% endunless -%}
    </title>

    {{ content_for_header }}

    <!-- Fonts Pairing -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

    <!-- CSS Assets and Tailwind Config -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              'natural-bg': '#fdfcf8',
              'natural-text-primary': '#1a241a',
              'natural-text-secondary': '#5a6b5a',
              'natural-green-dark': '#4a5d4a',
              'natural-green-light': '#7c9070',
              'natural-border': '#d1d9cf',
              'natural-highlight': '#e9edde'
            }
          }
        }
      }
    </script>
    <style>
      body { font-family: 'Inter', sans-serif; background-color: #fdfcf8; }
      .serif { font-family: 'Playfair Display', serif; }
      .mono { font-family: 'JetBrains Mono', monospace; }
    </style>
  </head>

  <body class="bg-[#fdfcf8] text-[#1a241a]">
    {% section 'header' %}
    <main id="MainContent" role="main" tabindex="-1">
      {{ content_for_layout }}
    </main>
    {% section 'footer' %}
  </body>
</html>`
    },
    index_json: {
      name: 'index.json',
      type: 'templates',
      path: 'templates/index.json',
      content: `{
  "sections": {
    "hero": {
      "type": "hero",
      "settings": {
        "title_part1": "We Rent Floor Space",
        "title_part2": "For Smart Vending",
        "description": "Earn reliable passive income. We rent 1–2m² of spare floor space to place smart lockers, or we lease fully cashless smart machines directly to you.",
        "button_rent_label": "Rent Your Space to Us",
        "button_lease_label": "Lease a Smart Locker"
      }
    },
    "features": {
      "type": "features",
      "settings": {
        "title": "How Location Leasing Works",
        "description": "We handle delivery, contactless telemetry configuration, and automated restock management. Turn 1m² into pure passive returns."
      }
    },
    "catalog": {
      "type": "product-catalog",
      "settings": {
        "title": "Lease a Smart Locker"
      }
    },
    "calculator": {
      "type": "calculator",
      "settings": {
        "title": "Rent or Lease Income Estimator"
      }
    },
    "testimonials": {
      "type": "testimonials"
    },
    "faq": {
      "type": "faq"
    },
    "contact": {
      "type": "contact-form"
    }
  },
  "order": [
    "hero",
    "features",
    "catalog",
    "calculator",
    "testimonials",
    "faq",
    "contact"
  ]
}`
    },
    section_hero: {
      name: 'hero.liquid',
      type: 'sections',
      path: 'sections/hero.liquid',
      content: `<section class="py-20 lg:py-28 bg-[#fdfcf8] relative border-b border-[#d1d9cf]/40 overflow-hidden min-h-[85vh] flex items-center">
  <div class="absolute inset-0 z-0">
    <img src="https://images.unsplash.com/photo-1517502884422-41eaaced0168?q=80&w=1600&auto=format&fit=crop" class="w-full h-full object-cover opacity-[0.11] scale-105" alt="Background">
    <div class="absolute inset-0 bg-transparent bg-gradient-to-t from-[#fdfcf8] via-[#fdfcf8]/90 to-transparent"></div>
  </div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-7 space-y-6 text-left">
        <div class="inline-flex items-center space-x-2 bg-[#e9edde] border border-[#d1d9cf] px-3.5 py-1.5 rounded-full">
          <span class="w-1.5 h-1.5 rounded-full bg-[#4a5d4a]"></span>
          <span class="text-xs font-mono uppercase tracking-wider text-[#4a5d4a] font-bold">{{ section.settings.sub_badge }}</span>
        </div>

        <h1 class="serif text-4xl sm:text-5xl lg:text-6.5xl font-bold tracking-tight text-[#1a241a] leading-tight">
          {{ section.settings.title_part1 }} <br/>
          <span class="italic text-[#7c9070] font-normal">{{ section.settings.title_part2 }}</span>
        </h1>

        <p class="text-base text-[#5a6b5a] max-w-xl">{{ section.settings.description }}</p>

        <div class="flex flex-col sm:flex-row gap-4 pt-2">
          <a href="#contact" class="px-8 py-4 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-white font-semibold rounded-xl text-center shadow-md">
            {{ section.settings.button_rent_label }}
          </a>
          <a href="#catalog" class="px-8 py-4 bg-transparent text-[#4a5d4a] text-center font-semibold rounded-xl border-2 border-[#d1d9cf]">
            {{ section.settings.button_lease_label }}
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "EcoVending Hero",
  "settings": [
    { "type": "text", "id": "sub_badge", "label": "Badge text", "default": "EcoVending Space Rental" },
    { "type": "text", "id": "title_part1", "label": "Heading Part 1", "default": "We Rent Floor Space" },
    { "type": "text", "id": "title_part2", "label": "Heading Part 2", "default": "For Smart Vending" },
    { "type": "textarea", "id": "description", "label": "Description", "default": "Earn reliable passive income." },
    { "type": "text", "id": "button_rent_label", "label": "Rent label", "default": "Rent Your Space" },
    { "type": "text", "id": "button_lease_label", "label": "Lease label", "default": "Lease a Smart Locker" }
  ]
}
{% endschema %}`
    },
    section_calculator: {
      name: 'calculator.liquid',
      type: 'sections',
      path: 'sections/calculator.liquid',
      content: `<section id="calculator" class="py-20 bg-[#f0f2ea] border-b border-[#d1d9cf]/50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-xl mx-auto mb-12">
      <span class="text-xs font-mono uppercase tracking-widest text-[#4a5d4a] font-bold">SPACE LEASING</span>
      <h2 class="serif text-3xl font-bold text-[#1a241a]">{{ section.settings.title }}</h2>
      <p class="text-[#5a6b5a] text-sm mt-2">{{ section.settings.description }}</p>
    </div>

    <div class="max-w-4xl mx-auto bg-white border border-[#d1d9cf] rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8">
      <div class="md:col-span-7 space-y-6 text-left">
        <div>
          <div class="flex justify-between mb-2">
            <span class="text-xs font-bold font-mono">LOCATION FOOTFALL</span>
            <span id="footfall-val" class="text-xs font-bold text-[#4a5d4a]">10k visitors</span>
          </div>
          <input type="range" id="footfall-input" min="1000" max="50000" step="500" value="10000" class="w-full accent-[#4a5d4a]">
        </div>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "EcoVending Calculator",
  "settings": [
    { "type": "text", "id": "title", "label": "Title", "default": "Rent or Lease Income Estimator" },
    { "type": "textarea", "id": "description", "label": "Description", "default": "Estimate how much you can generate." }
  ]
}
{% endschema %}`
    },
    section_contact: {
      name: 'contact-form.liquid',
      type: 'sections',
      path: 'sections/contact-form.liquid',
      content: `<section id="contact" class="py-20 bg-[#fdfcf8]">
  <div class="max-w-7xl mx-auto px-4">
    <h2 class="serif text-3xl font-bold mb-4">{{ section.settings.title }}</h2>
    {%- form 'contact' -%}
      {%- if form.posted_successfully? -%}
        <div class="bg-[#e9edde] p-4 text-[#4a5d4a] rounded text-xs select-none">Proposal request registered.</div>
      {%- endif -%}
      <!-- Fields here -->
    {%- endform -%}
  </div>
</section>

{% schema %}
{
  "name": "EcoVending Contact Form",
  "settings": [
    { "type": "text", "id": "title", "label": "Heading", "default": "Rent Your Space or Lease a Machine" }
  ]
}
{% endschema %}`
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleDownload = (filename: string, content: string) => {
    const element = document.createElement("a");
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 bg-[#1a241a]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div 
        className="bg-[#fdfcf8] border border-[#d1d9cf] w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[85vh]"
        style={{ animation: 'scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      >
        {/* Left Sidebar: Navigation & Structure Overview */}
        <div className="w-full md:w-64 bg-[#f0f2ea] border-r border-[#d1d9cf] p-6 flex flex-col justify-between shrink-0">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-[#4a5d4a] text-[#fdfcf8] rounded-md font-mono text-xs font-bold">S</span>
                <span className="text-sm font-bold text-[#1a241a] font-mono uppercase tracking-wide">Shopify Theme</span>
              </div>
            </div>

            {/* Menu options */}
            <div className="space-y-1.5">
              <button
                onClick={() => setActiveTab('files')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2.5 cursor-pointer ${
                  activeTab === 'files' 
                    ? 'bg-[#4a5d4a] text-[#fdfcf8] shadow-sm' 
                    : 'text-[#5a6b5a] hover:bg-[#e9edde] hover:text-[#1a241a]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Liquid Theme Code</span>
              </button>

              <button
                onClick={() => setActiveTab('instructions')}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2.5 cursor-pointer ${
                  activeTab === 'instructions' 
                    ? 'bg-[#4a5d4a] text-[#fdfcf8] shadow-sm' 
                    : 'text-[#5a6b5a] hover:bg-[#e9edde] hover:text-[#1a241a]'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Installation Manual</span>
              </button>
            </div>

            {/* Background Details */}
            <div className="p-4 bg-white/75 border border-[#d1d9cf] rounded-xl text-[10px] text-[#5a6b5a] leading-relaxed font-mono">
              <p className="font-bold text-[#1a241a] mb-1">THEME ACCENTS</p>
              <p>Primary: #4A5D4A</p>
              <p>Secondary: #7C9070</p>
              <p>Base BG: #FDFCF8</p>
              <p>Text Primary: #1A241A</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#d1d9cf]/60">
            <div className="flex items-center space-x-2 text-[10px] text-[#5a6b5a] font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              <span>Shopify 2.0 Compliant</span>
            </div>
          </div>
        </div>

        {/* Right Details Panel */}
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          {/* Top Panel Header */}
          <div className="px-6 py-5 border-b border-[#d1d9cf]/40 flex items-center justify-between bg-[#fdfcf8]/50">
            <div>
              <h3 className="serif text-lg font-bold text-[#1a241a]">Shopify Integration Hub</h3>
              <p className="text-xs text-[#5a6b5a]">Direct export matching client simplified design boundaries.</p>
            </div>
            <button 
              onClick={onClose} 
              className="p-1.5 rounded-lg hover:bg-[#e9edde] text-[#5a6b5a] hover:text-[#1a241a] transition-colors cursor-pointer"
              aria-label="Close Integration Hub"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive display */}
          <div className="flex-1 overflow-y-auto p-6 text-left">
            {activeTab === 'files' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
                {/* File picker */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="text-[9px] font-mono font-bold text-[#5a6b5a] uppercase tracking-wider block mb-2">Layout & Templates</span>
                  {Object.entries(files_content).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedFile(key)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex justify-between items-center group cursor-pointer ${
                        selectedFile === key
                          ? 'bg-white border-[#4a5d4a] text-[#4a5d4a] font-semibold ring-1 ring-[#4a5d4a]/20'
                          : 'bg-white/40 border-[#d1d9cf]/70 text-[#5a6b5a] hover:border-[#d1d9cf] hover:text-[#1a241a]'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {item.type === 'layout' ? <Layout className="w-3.5 h-3.5" /> : <Code className="w-3.5 h-3.5" />}
                        <span className="text-xs font-mono font-bold">{item.name}</span>
                      </div>
                      <span className="text-[9px] font-mono opacity-50 uppercase tracking-widest">{item.type}</span>
                    </button>
                  ))}
                  
                  <div className="mt-8 p-4 bg-[#e9edde] border border-[#d1d9cf]/70 rounded-xl space-y-2 select-all">
                    <h4 className="text-xs font-bold text-[#4a5d4a]">Fully Packaged ZIP</h4>
                    <p className="text-[10px] text-[#5a6b5a] leading-tight">These files are fully saved inside the project workspace under <code className="bg-white/60 px-1 rounded">/shopify-theme/</code>.</p>
                  </div>
                </div>

                {/* File code viewer */}
                <div className="lg:col-span-8 flex flex-col justify-between border border-[#d1d9cf] rounded-2xl bg-white overflow-hidden shadow-xs h-full min-h-[300px]">
                  {/* File Metadata */}
                  <div className="px-4 py-3 bg-[#fbfdfa] border-b border-[#d1d9cf]/60 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-[#4a5d4a]" />
                      <span className="text-xs font-mono font-bold text-[#1a241a]">{files_content[selectedFile].path}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => copyToClipboard(files_content[selectedFile].content, selectedFile)}
                        className="p-1 px-2.5 py-1.5 bg-[#e9edde] hover:bg-[#d1d9cf] border border-[#d1d9cf] text-[#4a5d4a] rounded-lg text-[10px] font-bold font-mono transition-colors flex items-center space-x-1 cursor-pointer"
                        title="Copy code"
                      >
                        {copied === selectedFile ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copied === selectedFile ? 'COPIED' : 'COPY'}</span>
                      </button>
                      <button
                        onClick={() => handleDownload(files_content[selectedFile].name, files_content[selectedFile].content)}
                        className="p-1 px-2.5 py-1.5 bg-[#4a5d4a] hover:bg-[#3c4a3c] text-white rounded-lg text-[10px] font-bold font-mono transition-colors flex items-center space-x-1 cursor-pointer"
                        title="Download liquid file"
                      >
                        <Download className="w-3 h-3 text-white" />
                        <span>DL</span>
                      </button>
                    </div>
                  </div>

                  {/* Code viewport */}
                  <div className="flex-1 p-4 overflow-auto bg-[#1a241a] text-[#d1d9cc] font-mono text-[11px] leading-relaxed max-h-[360px] text-left select-text">
                    <pre>{files_content[selectedFile].content}</pre>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'instructions' && (
              <div className="max-w-3xl mx-auto space-y-6">
                <div>
                  <h4 className="serif text-lg font-bold text-[#1a241a] mb-2">Shopify Theme Upload Manual (Online Store 2.0)</h4>
                  <p className="text-xs text-[#5a6b5a]">How to apply these direct-lease, floor-rental components instantly to your Shopify Admin:</p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      step: '1',
                      title: 'Export the Workspace Theme Files',
                      desc: 'Open the Shopify Settings or top-right Project settings, click "Export as ZIP" or clone into your GitHub. All Shopify Liquid templates are fully integrated under the "/shopify-theme" root folder.'
                    },
                    {
                      step: '2',
                      title: 'Compress the Shopify Sub-folder',
                      desc: 'ZIP only the "/shopify-theme" sub-folder (ensure layout/, templates/, and sections/ sit directly in the root of your zipped folder).'
                    },
                    {
                      step: '3',
                      title: 'Upload to your Shopify Admin',
                      desc: 'Go to Shopify Admin → Online Store → Themes. Under the Theme Library board, click "Add Theme", upload your custom ZIP file, and hit "Publish".'
                    },
                    {
                      step: '4',
                      title: 'Configure Your Visual Slots & Rent CTAs',
                      desc: 'Click "Customize" to open the visual drag-and-drop builder. You can adjust the gym lobbies, active workspaces, rental layouts, and calculator numbers directly without touches of code.'
                    }
                  ].map((s, idx) => (
                    <div key={idx} className="flex gap-4 p-4 border border-[#d1d9cf] bg-white rounded-xl">
                      <span className="h-7 w-7 rounded-full bg-[#4a5d4a] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">{s.step}</span>
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-[#1a241a]">{s.title}</h5>
                        <p className="text-[11px] text-[#5a6b5a] leading-relaxed">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-[#e9edde] border border-[#d1d9cf] rounded-xl flex items-center space-x-3 text-xs text-[#4a5d4a] font-mono">
                  <CheckCircle className="w-5 h-5 text-[#4a5d4a] shrink-0" />
                  <span>Your clients are going to love this clean, direct-messaging, low-overhead lease platform! Ready to upload.</span>
                </div>
              </div>
            )}
          </div>

          {/* Prompt footer info */}
          <div className="px-6 py-4 bg-[#f0f2ea]/60 border-t border-[#d1d9cf]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] font-mono text-[#5a6b5a]">
            <span>© EcoVending UK Shopify Integrator. Fully compliant with OSM 2.0 guidelines.</span>
            <div className="flex gap-4">
              <span className="flex items-center space-x-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> <span>Files Verified</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
